// A page of the app in a real browser, for what only a page does: headless Chrome driven over its
// DevTools pipe (fd 3 in, fd 4 out, one JSON message per NUL), so no package is needed.
//
//   const page = await openPage('http://127.0.0.1:43284/admin.html');
//   await page.until('document.querySelector("#grid tbody tr")');
//   await page.run('document.querySelector("#add-row").click()');
//   await page.close();
import { tempDir } from '../her-app/lib.mjs';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// The browser: CHROME_PATH when it is set, else Chrome where macOS puts it, else the first of the names a Linux machine (a CI runner) gives it
// that is on the PATH. Never a guess: when none is there, the page tests say where they looked.
const CHROME_NAMES = ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser'];
export function findChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const mac = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  if (fs.existsSync(mac)) return mac;
  for (const dir of (process.env.PATH || '').split(path.delimiter)) {
    for (const name of CHROME_NAMES) if (dir && fs.existsSync(path.join(dir, name))) return path.join(dir, name);
  }
  throw new Error(`No Chrome: not at ${mac}, and none of ${CHROME_NAMES.join(', ')} on the PATH. Set CHROME_PATH to run the page tests`);
}
// On Linux the browser runs as an ordinary user inside a container or a runner, where its own sandbox cannot start (the kernel refuses it
// unprivileged user namespaces) and /dev/shm is small; the page tests run only the project's own pages, so the sandbox is off there and only there.
// Headless Chromium on Linux has no pointing device, so the page's `(hover: none)` and `(pointer: coarse)` media queries match, as on a phone (the pencils
// of the street and the Fair are always shown there, by design); a test of what a person with a mouse sees says it has one, as headless Chrome on macOS does.
// No sound card: Chrome's audio clock follows the machine's output device and stands still when it is busy or gone (street-music saw 0.005 s after 3 s), so a page's music never played a step; with the output off the clock runs on its own.
// Headless Chrome on Linux draws classic scrollbars of 15 px (macOS's are overlays that take no room), so a page was 15 px narrower than the window
// it was sized to ("the picture is as wide as its frame (1770 of 1785)", nightly run 51815951160): hidden, as on the Mac the figures come from.
const LINUX_FLAGS = process.platform === 'linux'
  ? ['--no-sandbox', '--hide-scrollbars', '--disable-dev-shm-usage', '--blink-settings=primaryHoverType=2,availableHoverTypes=2,primaryPointerType=4,availablePointerTypes=4'] : [];

// A page's animation frames, held by the test: put in with page.inEveryPage(FRAMES_HELD) (or page.run for the page already open), the page's frames wait
// until window.__frames.step() (one frame, awaited, the frames after it held again) or .go() (they run again); .hold() holds them once more. A slow runner
// draws few frames between two steps of a test and a fast one many: a test of what a page draws in a look, or of where a thing starts, holds them, so
// what it reads is the same on both (garage-lift, garage-job-signs).
export const FRAMES_HELD = `(() => { if (window.__frames) return; const real = window.requestAnimationFrame.bind(window); let held = [];
  window.requestAnimationFrame = (cb) => (held ? (held.push(cb), 0) : real(cb));
  window.__frames = {
    hold() { held = held || []; return true; },
    step() { const now = (held || []).splice(0); return new Promise((done) => { for (const cb of now) real(cb); real(() => done(true)); }); },
    go() { const now = held || []; held = null; for (const cb of now) real(cb); return true; },
  }; })()`;

export async function openPage(url, { timeoutMs = 20000 } = {}) {
  const CHROME = findChrome();
  if (!fs.existsSync(CHROME)) throw new Error(`No Chrome at ${CHROME}: set CHROME_PATH to run the page tests`);
  const profile = tempDir('worlds-chrome-');
  const chrome = spawn(CHROME, ['--headless=new', '--disable-audio-output', '--remote-debugging-pipe', '--no-first-run', '--no-default-browser-check', ...LINUX_FLAGS,
    `--user-data-dir=${profile}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe', 'pipe', 'pipe'] });
  let log = '';
  chrome.stderr.on('data', (d) => { log += d; });
  const [, , , input, output] = chrome.stdio;
  let nextId = 1;
  const waiting = new Map();
  const thrown = [];
  const frames = new Map();          // sessionId -> targetInfo of a frame of another site, once frame() asked for them
  let buffer = '';
  output.on('data', (chunk) => {
    buffer += chunk;
    let end;
    while ((end = buffer.indexOf('\0')) >= 0) {
      const message = JSON.parse(buffer.slice(0, end));
      buffer = buffer.slice(end + 1);
      // What the page itself threw or wrote as an error: a test asks for them with errors().
      if (message.method === 'Runtime.exceptionThrown') thrown.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text);
      if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') thrown.push(message.params.args.map((x) => x.description || x.value).join(' '));
      // A frame of another site inside the page runs in a process of its own: it is a target of its own, attached to once frame() asks (setAutoAttach).
      if (message.method === 'Target.attachedToTarget' && message.params.targetInfo.type === 'iframe') frames.set(message.params.sessionId, message.params.targetInfo);
      if (message.method === 'Target.detachedFromTarget') frames.delete(message.params.sessionId);
      const w = message.id && waiting.get(message.id);
      if (!w) continue;
      waiting.delete(message.id);
      message.error ? w.reject(new Error(`${w.method}: ${message.error.message}`)) : w.resolve(message.result);
    }
  });
  const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    const id = nextId++;
    const timer = setTimeout(() => { waiting.delete(id); reject(new Error(`${method} got no answer in ${timeoutMs} ms\n${log}`)); }, timeoutMs);
    waiting.set(id, { method, resolve: (r) => { clearTimeout(timer); resolve(r); }, reject: (e) => { clearTimeout(timer); reject(e); } });
    input.write(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }) + '\0');
  });
  // Chrome writes its profile until it has exited, so the profile goes after that.
  const close = async () => {
    if (chrome.exitCode === null && chrome.signalCode === null) { const exited = once(chrome, 'exit'); chrome.kill(); await exited; }
    // Its helper processes (on Linux, Chromium's zygote and renderers) can still be writing into the profile a moment after the browser itself is gone:
    // the folder is removed when they have stopped, which is when it can be.
    for (let attempt = 0; ; attempt++) {
      try { fs.rmSync(profile, { recursive: true, force: true }); return; } catch (e) {
        if (!['ENOTEMPTY', 'EBUSY'].includes(e.code) || attempt >= 100) throw e;
        await new Promise((r) => setTimeout(r, 100));
      }
    }
  };
  try {
    const { targetId } = await send('Target.createTarget', { url });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    await send('Runtime.enable', {}, sessionId);          // the page's errors, those thrown before this too
    // An expression's value in the page (awaited when it is a promise); a thrown error is thrown here.
    const run = async (expression) => {
      const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }, sessionId);
      if (r.exceptionDetails) throw new Error(`In the page: ${r.exceptionDetails.exception?.description || r.exceptionDetails.text}`);
      return r.result.value;
    };
    // Waits until an expression is truthy, and gives its value.
    const until = async (expression, what = expression) => {
      const start = Date.now();
      for (;;) {
        const value = await run(expression).catch(() => undefined);
        if (value) return value;
        if (Date.now() - start > timeoutMs) throw new Error(`The page never showed: ${what}\nIts message: ${await run("document.getElementById('message')?.textContent").catch(() => '?')}`);
        await new Promise((r) => setTimeout(r, 100));
      }
    };
    // The page loaded again, and the NEW page waited for. `location.reload()` returns at once and the old document is still the page for a moment:
    // an `until` that follows it can be satisfied by the old document (what it shows is what the test was waiting for), and the next step then runs in a
    // document that is about to go (an answer of "Inspected target navigated or closed", or a drop made there that the new page never had).
    // A mark left on the old window says which is which.
    const reload = async () => {
      await run(`window.__beforeReload = true`);
      await run(`location.reload()`).catch(() => undefined);
      await until(`window.__beforeReload === undefined && document.readyState === 'complete'`, 'the page, loaded again');
    };
    // The same for an address: the page navigated to it, and the NEW document waited for (an address of the same site leaves the old page answering for a moment).
    const goto = async (url) => {
      await run(`window.__beforeReload = true`);
      await run(`location.href = ${JSON.stringify(url)}`).catch(() => undefined);
      await until(`window.__beforeReload === undefined && document.readyState === 'complete'`, `the page at ${url}`);
    };
    // A script that runs first in every document the page loads from here on (a sign-in loads the page again, and what a test put on the old window is gone).
    const inEveryPage = async (source) => { await send('Page.enable', {}, sessionId); await send('Page.addScriptToEvaluateOnNewDocument', { source }, sessionId); };
    // A click at a point, again and again as a person would when nothing happened, until the expression is truthy: for a page that takes
    // its clicks only once it has finished starting, with nothing on it to say so (the world inside a frame).
    const clickUntil = async (x, y, expression, what = expression) => {
      const start = Date.now();
      for (;;) {
        await click(x, y);
        const value = await run(expression).catch(() => undefined);
        if (value) return value;
        if (Date.now() - start > timeoutMs) throw new Error(`Clicking at (${x}, ${y}) never made the page show: ${what}`);
        await new Promise((r) => setTimeout(r, 250));
      }
    };
    // A picture of the page at a given size, as PNG bytes, for a reader to look at.
    const shot = async (file, { width = 1500, height = 900 } = {}) => {
      await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false }, sessionId);
      const { data } = await send('Page.captureScreenshot', { format: 'png' }, sessionId);
      fs.writeFileSync(file, Buffer.from(data, 'base64'));
    };
    // The page as wide and as tall as a given window (a test of a layout says which).
    const size = (width, height) => send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false }, sessionId);
    // What a person does with the mouse and the keyboard: a click at a point of the page, and text typed where the caret is.
    // A key held while clicking is named in modifiers: 1 Alt, 2 Ctrl, 4 Meta (Command), 8 Shift, added together.
    const click = async (x, y, { modifiers = 0 } = {}) => {
      for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x, y, modifiers, button: 'left', buttons: type === 'mousePressed' ? 1 : 0, clickCount: 1 }, sessionId);
    };
    // A press at one point, a move to another in a few steps and a release: what dragging with the mouse is.
    // With button: 'right' it is the right button that is held (a Mac's two-finger press).
    const drag = async (x1, y1, x2, y2, { steps = 8, hold = false, button = 'left' } = {}) => {
      const down = button === 'right' ? 2 : 1;
      const at = (type, x, y, buttons) => send('Input.dispatchMouseEvent', { type, x, y, button, buttons, clickCount: 1 }, sessionId);
      await at('mouseMoved', x1, y1, 0);
      await at('mousePressed', x1, y1, down);
      for (let i = 1; i <= steps; i++) { await at('mouseMoved', x1 + ((x2 - x1) * i) / steps, y1 + ((y2 - y1) * i) / steps, down); await new Promise((r) => setTimeout(r, 30)); }
      if (!hold) await at('mouseReleased', x2, y2, 0);
    };
    // The pointer moved to a point, with no button: what hovering is.
    const hover = (x, y) => send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y, button: 'none', buttons: 0 }, sessionId);
    // The wheel turned over a point: dy down (or up, below zero), as a mouse without a sideways wheel turns it.
    const wheel = (x, y, dx, dy) => send('Input.dispatchMouseEvent', { type: 'mouseWheel', x, y, deltaX: dx, deltaY: dy }, sessionId);
    const type = async (text) => { for (const ch of text) { await send('Input.insertText', { text: ch }, sessionId); await new Promise((r) => setTimeout(r, 30)); } };
    // A frame of ANOTHER site inside the page (a visualizer hosted outside the platform), found by the origin its document is at: run and until in it.
    // The page cannot reach into it (the same-origin rule), so it is reached as the browser's own target.
    let attaching = null;
    const frame = async (origin) => {
      attaching ??= send('Target.setAutoAttach', { autoAttach: true, waitForDebuggerOnStart: false, flatten: true }, sessionId);
      await attaching;
      const inIt = async (frameSession, expression) => {
        const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }, frameSession);
        if (r.exceptionDetails) throw new Error(`In the frame: ${r.exceptionDetails.exception?.description || r.exceptionDetails.text}`);
        return r.result.value;
      };
      const find = async () => { for (const id of frames.keys()) { if (await inIt(id, 'location.origin').catch(() => null) === origin) return id; } return null; };
      const start = Date.now();
      let id = null;
      while (!(id = await find())) { if (Date.now() - start > timeoutMs) throw new Error(`No frame of ${origin} in the page`); await new Promise((r) => setTimeout(r, 100)); }
      const runIn = async (expression) => { if (!frames.has(id)) id = await find(); return inIt(id, expression); };
      const untilIn = async (expression, what = expression) => {
        const begun = Date.now();
        for (;;) {
          const value = await runIn(expression).catch(() => undefined);
          if (value) return value;
          if (Date.now() - begun > timeoutMs) throw new Error(`The frame of ${origin} never showed: ${what}`);
          await new Promise((r) => setTimeout(r, 100));
        }
      };
      return { run: runIn, until: untilIn };
    };
    return { run, until, reload, goto, inEveryPage, clickUntil, close, shot, size, click, drag, type, hover, wheel, frame, errors: () => [...thrown] };
  } catch (e) { await close(); throw e; }
}

// The list of what a picture does not draw is closed to a button (street/widgets/unknowns.js): somebody about to press or drag a name in it opens it first, as a person does.
export async function openListFor(page, selector) {
  const at = await page.run(`(() => { const el = document.querySelector(${JSON.stringify(selector)}), a = el?.closest('.unknowns'); if (!a || a.classList.contains('open')) return null;
    const r = a.querySelector(':scope > .unknowns-toggle').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
  if (!at) return;
  await page.click(at[0], at[1]);
  await page.until(`document.querySelector(${JSON.stringify(selector)}).closest('.unknowns').classList.contains('open')`, 'the list of what is not drawn, open');
}

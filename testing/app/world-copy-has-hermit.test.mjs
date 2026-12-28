// The copy's image carries what HermiT needs, so the first check of a world does not download it.
// Owner, 2026-12-28, of the published site: the HermiT validator "ran, it's just VERY slow", and its page threw "Failed to fetch". The copy's image had no Java
// and no ROBOT: the first check fetched a 200 MB Java runtime and robot.jar into /tmp on half a CPU, inside a copy that has 1 GiB for the app, its Postgres, the
// OWL engine's Python and now a JVM (world-copy/README.md said so, under "HermiT").
// Run: node --test testing/app/world-copy-has-hermit.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT } from '../her-app/lib.mjs';

const dockerfile = fs.readFileSync(path.join(PROJECT, 'world-copy/Dockerfile'), 'utf8');
const runner = fs.readFileSync(path.join(PROJECT, 'app/platform/execution-substrates/owl/take-test.py'), 'utf8');
const pinned = (name) => new RegExp(`^${name} = (?:f?)'([^']+)'`, 'm').exec(runner)?.[1];

test('the image holds the pinned robot.jar and a Java 17 runtime where the runner looks for them, and says so in ROBOT_LOCAL_HOME', () => {
  const home = /^ENV ROBOT_LOCAL_HOME=(\S+)/m.exec(dockerfile)?.[1];
  assert.ok(home, 'ENV ROBOT_LOCAL_HOME names the folder that holds them');
  assert.ok(!home.startsWith('/tmp'), 'not in /tmp: the runner cleans and empties that');
  assert.ok(pinned('ROBOT_VERSION') && /^ROBOT_JAR_SHA256 = '[0-9a-f]{64}'/m.test(runner), 'the runner pins a version and a checksum');
  assert.match(dockerfile, /ROBOT_VERSION = /, 'the image build reads the version from the runner, so the pin has one home');
  assert.match(dockerfile, /ROBOT_JAR_SHA256 = /, 'and the checksum');
  assert.ok(dockerfile.includes('robot-$version.jar'), 'the jar is saved as robot-<version>.jar, the name the runner looks for');
  assert.match(dockerfile, /sha256sum -c/, 'and checked against that checksum');
  assert.match(dockerfile, /api\.adoptium\.net\/v3\/binary\/latest\/17\/ga\/linux\/\S*jre/, 'a Java 17 runtime is fetched while the image is built');
  assert.ok(dockerfile.includes('$ROBOT_LOCAL_HOME/jre'), 'its folder is jre/ under that home');
});

test('the image proves it while it is built: the runner finds ROBOT without fetching, and the JVM has a heap of its own so it cannot take the copy\'s memory', () => {
  assert.match(dockerfile, /ENV ROBOT_JAVA_ARGS=.*-Xmx\d+m/, 'ROBOT_JAVA_ARGS caps the heap');
  assert.match(dockerfile, /robot_available\(\)/, 'the build asks the runner whether ROBOT can run, and fails if it cannot');
});

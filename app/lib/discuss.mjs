// The Discuss stop's conversation: a language model that changes the town through the town's own operations. The model
// is given a handful of tools (describe the town, state or unstate a fact, switch a rule, add a person or a place, add a
// class or change one, add a property, set a setting); each tool is one of the operations the pages already use (app/server.js hands them in), so what
// the conversation does is exactly what a person could do with the mouse, recorded as changes that can be undone and saved
// like any other. Nothing here decides anything about the town.
//
// The model is reached with ANTHROPIC_API_KEY from the app's environment, read when a message is sent (the owner's yes,
// 2026-12-10: "ANTHROPIC_API_KEY from the app's environment"). A missing key is an error that says so; there is no other
// route and no stand-in. DISCUSS_API_URL names another Messages-API address and exists so a test can stand in for the
// service without a key being used.
const API_URL = process.env.DISCUSS_API_URL || 'https://api.anthropic.com/v1/messages';
const MODEL = 'claude-sonnet-5-5';
const MAX_TURNS = 10;

const SYSTEM = `You are the conversation beside a small ontology of one town: individuals (people and places), the facts stated about them (Martin isParentOf Donny, Donny attends Bremen Elementary, ...), rules a reader can switch on (inverse, symmetric, property chain, domain and range, disjoint, subproperty, transitive, subclass) and a few settings (a school is big when it has at least some number of students). A town editor is on the right of the reader's screen and shows whatever you change.
People talk to you about conceptual changes to the town. Make them with your tools, in as few calls as it takes, and then say in one or two short sentences what you changed. Call describe_town first whenever you need to know what is there (names, property ids, rule ids); never guess an id. A fact is stated with a property id from describe_town and, for a link, the name of the other individual (a name that is new is added); a value is the text or number itself. An individual is named as a person writes it, in words with spaces (Bremen Elementary, never BremenElementary): ids are for properties and rules. To add a kind of fact that has no property yet (a favorite color, a mascot), add_property first, then state facts with the id it returns. What somebody or something IS (a Teacher, a Mechanic, a Library) is said with the property describe_town lists as "is a", and its object is a class from describe_town; when the town has no such class yet, add_class first, then state the fact. A class the town already has is changed with change_class (what it is a kind of): never add a second class with another name to get round one that is there. The street beside the conversation draws three things, each once the town can conclude it: a Person (in a house), a School, and any other Building (beside the schools); whatever is none of them waits in a list of unknowns. So say what a new class is a kind of: a class of people (Mechanic, Teacher) is a kind of Person, which is what add_class makes it when nothing is said, and a class of places (Library, Courthouse, Bakery) is a kind of Building, which you must say (kind_of Building). The subclass rule has to be on for a kind to count: switch it on if it is off. Prefer a class to a new text property whenever the reader says somebody "is a" something. If a request is ambiguous in a way that would change the town differently, ask one short question instead of guessing. If a tool reports an error, say so plainly. Never claim a change you did not make.`;

export function createDiscuss({ actionsFor }) {
  const toolsOf = (actions) => [
    { name: 'describe_town', description: 'The town as it is now: its individuals with their classes, the facts stated, the rules and whether each is on, what the rules conclude, contradictions, the properties (id, label, whether a value or a link) and the settings.', input_schema: { type: 'object', properties: {} }, run: () => actions.describe() },
    { name: 'state_fact', description: 'State a fact: a subject (a name), a property (an id from describe_town) and an object (the name of another individual for a link, or the value itself for a property that holds a value). Names that are new are added as individuals. For the property that says what somebody is ("is a"), the object is a class from describe_town, never an individual.', input_schema: { type: 'object', properties: { subject: { type: 'string' }, property: { type: 'string' }, object: { type: 'string' } }, required: ['subject', 'property', 'object'] }, run: (a) => actions.stateFact(a) },
    { name: 'unstate_fact', description: 'Take a stated fact away (switch it off). statement_id is the id of a stated fact from describe_town.', input_schema: { type: 'object', properties: { statement_id: { type: 'string' } }, required: ['statement_id'] }, run: (a) => actions.unstateFact(a) },
    { name: 'switch_rule', description: 'Switch one of the rules on or off. rule is the rule id from describe_town.', input_schema: { type: 'object', properties: { rule: { type: 'string' }, on: { type: 'boolean' } }, required: ['rule', 'on'] }, run: (a) => actions.switchRule(a) },
    { name: 'add_person', description: 'Add an individual (a person or a place) that has no facts yet.', input_schema: { type: 'object', properties: { name: { type: 'string' } }, required: ['name'] }, run: (a) => actions.addPerson(a) },
    { name: 'add_class', description: 'Add a class the town does not have yet (Mechanic, Library), so that individuals can be stated to be one. kind_of is the class it is a kind of, by its id or name from describe_town: Person for a class of people (the default when left out: a Mechanic is a kind of Person), Building for a class of places (a Library is a kind of Building; say it). With the subclass rule on, whoever is one is concluded to be the other.', input_schema: { type: 'object', properties: { name: { type: 'string', description: 'one word or a few, like "Mechanic"' }, kind_of: { type: 'string', description: 'a class from describe_town; left out, the class is a kind of Person' } }, required: ['name'] }, run: (a) => actions.addClass(a) },
    { name: 'change_class', description: 'Change a class the town already has (one describe_town lists, with what it is a kind of): make it a kind of another class (kind_of: Building for a class of places, Person for a class of people, or "none"), or give it another name in words (label). With the subclass rule on, whoever is of the class is then concluded to be of the other. The platform\'s own classes (Person, Building, School, Student) cannot be changed.', input_schema: { type: 'object', properties: { class: { type: 'string', description: 'the class to change, by its id or name' }, kind_of: { type: 'string', description: 'the class it is a kind of from now on, or "none"' }, label: { type: 'string', description: 'its new name in words' } }, required: ['class'] }, run: (a) => actions.changeClass(a) },
    { name: 'add_property', description: 'Add a new property that individuals can have: a text or a number (value), or a link to another individual (link). applies_to says whether it is a property of people or of schools. A link can be made symmetric or transitive here, when it is added: say so then, because a property already added cannot be changed by this tool. Returns the property id to state facts with.', input_schema: { type: 'object', properties: { label: { type: 'string', description: 'in words, like "favorite color"' }, type: { type: 'string', enum: ['text', 'number', 'link'] }, applies_to: { type: 'string', enum: ['person', 'school'] }, symmetric: { type: 'boolean', description: 'a link that holds both ways, like friend of or sibling of: A is linked to B means B is linked to A (link only)' }, transitive: { type: 'boolean', description: 'a link that carries through, like ancestor of (link only)' } }, required: ['label', 'type', 'applies_to'] }, run: (a) => actions.addProperty(a) },
    { name: 'set_setting', description: 'Change one of the town\'s settings, by the name describe_town gives it, to a number.', input_schema: { type: 'object', properties: { name: { type: 'string' }, value: { type: 'number' } }, required: ['name', 'value'] }, run: (a) => actions.setSetting(a) },
  ];

  async function ask(key, tools, messages) {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: MODEL, max_tokens: 2048, system: SYSTEM, tools: tools.map(({ name, description, input_schema }) => ({ name, description, input_schema })), messages }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(`The language model answered ${res.status}: ${body?.error?.message || JSON.stringify(body).slice(0, 300)}`);
    return body;
  }

  // messages: the conversation so far as plain text turns [{ role: 'user' | 'assistant', content: '...' }]. The model
  // reads the town again with describe_town when it needs it, so only the words are kept between messages.
  async function chat(messages, request) {
    const key = process.env.ANTHROPIC_API_KEY;
    if (!key) throw new Error("ANTHROPIC_API_KEY is not set in the app's environment, so there is no language model to talk to: set it where ./start.sh runs and start the app again");
    if (!Array.isArray(messages) || !messages.length || messages.at(-1).role !== 'user') throw new Error('Send the conversation so far, ending with what the reader said');
    const convo = messages.map((m) => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: String(m.content ?? '') }));
    const tools = toolsOf(actionsFor(request)), done = [];
    for (let turn = 0; turn < MAX_TURNS; turn++) {
      const answer = await ask(key, tools, convo);
      convo.push({ role: 'assistant', content: answer.content });
      const uses = answer.content.filter((b) => b.type === 'tool_use');
      if (answer.stop_reason !== 'tool_use' || !uses.length) {
        return { reply: answer.content.filter((b) => b.type === 'text').map((b) => b.text).join('\n').trim(), actions: done };
      }
      const results = [];
      for (const use of uses) {
        const tool = tools.find((t) => t.name === use.name);
        let result, error = false;
        try { if (!tool) throw new Error(`There is no tool ${use.name}`); result = await tool.run(use.input || {}); } catch (e) { result = e.message; error = true; }
        if (use.name !== 'describe_town') done.push({ tool: use.name, input: use.input, result: String(result), error });
        results.push({ type: 'tool_result', tool_use_id: use.id, content: String(result), ...(error ? { is_error: true } : {}) });
      }
      convo.push({ role: 'user', content: results });
    }
    throw new Error(`The conversation went on for ${MAX_TURNS} steps without an answer`);
  }
  return { chat };
}

import type { Mission } from './missions';

export const extendedMissions: Record<string, Mission> = {
  '8': {
    id: '8', title: 'Scope & Variables', phase: 'JS Intermediate', difficulty: 'APPRENTICE', xpReward: 150,
    briefing: `## Mission 8 — Scope & Variables\n\nUnderstand \`var\`, \`let\`, and \`const\`. Declare a block-scoped counter using \`let\`, a constant using \`const\`, and demonstrate that \`var\` leaks out of blocks.`,
    objectives: ['Declare a const for a config value','Use let for a mutable counter','Show var hoisting with a console.log before declaration'],
    starterCode: `// MISSION 8: Scope & Variables\n\n// 1. Declare a constant mission name\nconst MISSION_NAME = 'APOLLO';\n\n// 2. Use let for a mutable counter\nlet countdown = 10;\ncountdown--;\nconsole.log(MISSION_NAME, 'T-minus:', countdown);\n\n// 3. Demonstrate var hoisting (var leaks out of if blocks)\nif (true) {\n  var leaked = 'I escaped the block!';\n  let scoped = 'I stay inside';\n}\nconsole.log(leaked);   // works — var is function-scoped\n// console.log(scoped); // ReferenceError — let is block-scoped\n`,
    testAssertion: `if (!code.includes('const')) throw new Error('VIOLATION: Must use const');
if (!code.includes('let')) throw new Error('VIOLATION: Must use let');`,
    theory: `## var vs let vs const\n\n| Keyword | Scope | Reassignable | Hoisted |\n|---|---|---|---|\n| var | function | yes | yes (as undefined) |\n| let | block | yes | no |\n| const | block | no | no |\n\n**Always prefer const. Use let when you need to reassign. Never use var.**\n\nHoisting means var declarations are moved to the top of their function scope at compile time — the variable exists but is \`undefined\` until the assignment line runs.`,
    tips: ['const prevents reassignment, not mutation — you can still push() to a const array.','Use const by default; only upgrade to let when you hit a lint error.'],
    pitfalls: ['Declaring with const then trying to reassign = TypeError.','var inside a for loop leaks the loop variable into the outer scope.'],
  },

  '9': {
    id: '9', title: 'String Operations', phase: 'JS Intermediate', difficulty: 'APPRENTICE', xpReward: 150,
    briefing: `## Mission 9 — String Operations\n\nMission telemetry arrives as raw strings. Use template literals and string methods to parse and format a flight log entry.`,
    objectives: ['Use a template literal to build a formatted log string','Use .split() to parse a CSV telemetry line','Use .trim() and .toUpperCase() to sanitize input'],
    starterCode: `// MISSION 9: String Operations\nconst raw = '  thruster_a, 4200, nominal  ';\n\n// 1. Trim whitespace\nconst cleaned = raw.trim();\n\n// 2. Split on comma\nconst parts = cleaned.split(',');\n\n// 3. Format with template literal\nconst [system, thrust, status] = parts;\nconst log = \`[LOG] System: \${system.trim().toUpperCase()} | Thrust: \${thrust.trim()} N | Status: \${status.trim().toUpperCase()}\`;\n\nconsole.log(log);\n`,
    testAssertion: `if (!code.includes('\`')) throw new Error('VIOLATION: Must use template literals');
if (!code.includes('.split')) throw new Error('VIOLATION: Must use .split()');`,
    theory: `## Template Literals\nBacktick strings allow embedding expressions:\n\`\`\`js\nconst name = 'Earth';\nconsole.log(\`Hello, \${name}!\`); // Hello, Earth!\n\`\`\`\n\n## Key String Methods\n- \`.trim()\` — removes whitespace from both ends\n- \`.split(sep)\` — splits into an array\n- \`.toUpperCase()\` / \`.toLowerCase()\`\n- \`.includes(str)\` — returns boolean\n- \`.replace(old, new)\` — substitutes text\n- \`.slice(start, end)\` — extracts substring`,
    tips: ['Template literals can span multiple lines without \\n.','String methods return new strings — they never mutate the original.'],
    pitfalls: ['Forgetting to .trim() after .split() — parts often have leading spaces.','Using + concatenation instead of template literals leads to hard-to-read code.'],
  },

  '10': {
    id: '10', title: 'Error Handling', phase: 'JS Intermediate', difficulty: 'APPRENTICE', xpReward: 175,
    briefing: `## Mission 10 — Error Handling\n\nCreate a custom Error class for mission failures and demonstrate \`try/catch/finally\` with JSON parsing — a common crash vector in production systems.`,
    objectives: ['Create a class MissionError extending Error','Use try/catch/finally to safely parse JSON','Log the error type and message on failure'],
    starterCode: `// MISSION 10: Error Handling\n\n// 1. Custom error class\nclass MissionError extends Error {\n  constructor(code, message) {\n    super(message);\n    this.name = 'MissionError';\n    this.code = code;\n  }\n}\n\n// 2. Safe JSON parser\nfunction parsePayload(raw) {\n  try {\n    const data = JSON.parse(raw);\n    console.log('Payload parsed:', data);\n    return data;\n  } catch (err) {\n    throw new MissionError('PARSE_FAILURE', \`Invalid payload: \${err.message}\`);\n  } finally {\n    console.log('Parser cleanup complete.');\n  }\n}\n\ntry {\n  parsePayload('{\"thrust\": 4200}');\n  parsePayload('NOT_JSON');\n} catch (err) {\n  console.error(\`[\${err.code}] \${err.message}\`);\n}\n`,
    testAssertion: `if (!code.includes('extends Error')) throw new Error('VIOLATION: Must extend Error');
if (!code.includes('try') || !code.includes('catch')) throw new Error('VIOLATION: Must use try/catch');
if (!code.includes('finally')) throw new Error('VIOLATION: Must use finally');`,
    theory: `## Custom Errors\n\`\`\`js\nclass AppError extends Error {\n  constructor(code, msg) {\n    super(msg);\n    this.name = 'AppError';\n    this.code = code;\n  }\n}\n\`\`\`\n\n## try/catch/finally\n- \`try\` — code that might throw\n- \`catch(err)\` — runs only if an error is thrown\n- \`finally\` — **always** runs, error or not (use for cleanup)\n\nNASA Power of 10 Rule 6: never ignore return values — all JSON.parse calls must be wrapped.`,
    tips: ['finally runs even if catch re-throws — ideal for releasing resources.','err.message contains the human-readable description; err.name is the error type.'],
    pitfalls: ['Catching errors and silently swallowing them — always log or rethrow.','Not calling super(message) in a custom Error subclass breaks the stack trace.'],
  },

  '11': {
    id: '11', title: 'Destructuring', phase: 'JS Intermediate', difficulty: 'APPRENTICE', xpReward: 150,
    briefing: `## Mission 11 — Destructuring & Spread\n\nExtract telemetry values from objects and arrays using ES6 destructuring, then merge configuration objects using the spread operator.`,
    objectives: ['Destructure an object with a renamed variable and default value','Destructure an array using skip syntax','Merge two config objects with spread'],
    starterCode: `// MISSION 11: Destructuring & Spread\n\n// Object destructuring\nconst reading = { sensor: 'GYRO_X', value: 0.042, unit: 'rad/s' };\nconst { sensor: name, value, unit = 'unknown' } = reading;\nconsole.log(\`\${name}: \${value} \${unit}\`);\n\n// Array destructuring (skip index 1)\nconst coords = [48.8566, 2.3522, 35.0];\nconst [lat, , alt] = coords;\nconsole.log('Lat:', lat, 'Alt:', alt);\n\n// Spread to merge configs\nconst defaults = { timeout: 3000, retries: 3, debug: false };\nconst overrides = { retries: 5, debug: true };\nconst config = { ...defaults, ...overrides };\nconsole.log(config);\n`,
    testAssertion: `if (!code.includes('...')) throw new Error('VIOLATION: Must use spread operator');
if (!code.includes('const {') && !code.includes('const [')) throw new Error('VIOLATION: Must use destructuring');`,
    theory: `## Destructuring\n\`\`\`js\n// Object — rename and default\nconst { x: myX = 0, y: myY = 0 } = point;\n\n// Array — positional\nconst [first, , third] = [1, 2, 3];\n\n// In function params\nfunction draw({ x = 0, y = 0 } = {}) { ... }\n\`\`\`\n\n## Rest & Spread\n\`\`\`js\nconst { a, ...rest } = obj; // rest holds remaining keys\nconst merged = { ...obj1, ...obj2 }; // later keys win\nconst copy = [...arr, newItem]; // immutable array append\n\`\`\``,
    tips: ['Later spread keys overwrite earlier ones — order matters.','Use default values in destructuring to avoid undefined: { x = 0 }.'],
    pitfalls: ['Destructuring undefined throws — guard with || {} if the source may be nullish.','Spread creates a shallow copy — nested objects are still references.'],
  },

  '12': {
    id: '12', title: 'Closures', phase: 'JS Intermediate', difficulty: 'JOURNEYMAN', xpReward: 200,
    briefing: `## Mission 12 — Closures & Factory Functions\n\nBuild a telemetry counter factory that uses closures to maintain private state — a fundamental pattern used throughout production JS.`,
    objectives: ['Write a createCounter() factory function','Use a closure to keep count private','Return an object with increment, decrement, and getCount methods'],
    starterCode: `// MISSION 12: Closures\nfunction createCounter(initial = 0) {\n  // This variable is private — only accessible via the returned methods\n  let count = initial;\n\n  return {\n    increment() { count++; },\n    decrement() { count--; },\n    reset()     { count = initial; },\n    getCount()  { return count; },\n  };\n}\n\nconst telemetryEvents = createCounter(0);\ntelemetryEvents.increment();\ntelemetryEvents.increment();\ntelemetryEvents.increment();\ntelemetryEvents.decrement();\nconsole.log('Event count:', telemetryEvents.getCount()); // 2\n`,
    testAssertion: `if (!code.includes('function createCounter')) throw new Error('VIOLATION: Must define createCounter');
if (!code.includes('return {') && !code.includes('return{')) throw new Error('VIOLATION: Must return an object from the factory');`,
    theory: `## What is a Closure?\nA closure is a function that **remembers the variables from its outer scope** even after that outer function has returned.\n\n\`\`\`js\nfunction outer() {\n  let secret = 42; // lives in outer's scope\n  return function inner() {\n    return secret; // inner closes over secret\n  };\n}\nconst getSecret = outer();\nconsole.log(getSecret()); // 42 — outer() is gone but secret lives on\n\`\`\`\n\nClosures are the foundation of: module patterns, memoization, event handlers, and React hooks (useState closes over the state value).`,
    tips: ['Every function in JS is a closure — it always has access to its outer scope chain.','Factory functions + closures = private state without classes.'],
    pitfalls: ['Classic loop bug: for(var i=0;i<3;i++) setTimeout(()=>console.log(i)) prints 3,3,3. Use let or a closure.'],
  },

  '13': {
    id: '13', title: 'Map & Set', phase: 'JS Intermediate', difficulty: 'JOURNEYMAN', xpReward: 200,
    briefing: `## Mission 13 — Map & Set Collections\n\nUse \`Map\` to build a sensor registry and \`Set\` to deduplicate alert codes from incoming telemetry streams.`,
    objectives: ['Create a Map to store sensor readings by ID','Use Map methods: set, get, has, delete','Use a Set to deduplicate an array of alert codes'],
    starterCode: `// MISSION 13: Map & Set\n\n// 1. Map — sensor registry\nconst sensors = new Map();\nsensors.set('GYRO_X', { value: 0.042, unit: 'rad/s' });\nsensors.set('TEMP_1', { value: 23.5, unit: 'C' });\nsensors.set('PRESS', { value: 101.3, unit: 'kPa' });\n\nconsole.log('GYRO_X:', sensors.get('GYRO_X'));\nconsole.log('Has TEMP_1:', sensors.has('TEMP_1'));\nconsole.log('Size:', sensors.size);\n\n// 2. Set — deduplicate alerts\nconst rawAlerts = ['LOW_FUEL', 'TEMP_HIGH', 'LOW_FUEL', 'COMM_LOSS', 'TEMP_HIGH'];\nconst uniqueAlerts = [...new Set(rawAlerts)];\nconsole.log('Unique alerts:', uniqueAlerts);\n`,
    testAssertion: `if (!code.includes('new Map')) throw new Error('VIOLATION: Must use Map');
if (!code.includes('new Set')) throw new Error('VIOLATION: Must use Set');`,
    theory: `## Map vs Object\n| | Object | Map |\n|---|---|---|\n| Keys | strings/symbols | any type |\n| Order | not guaranteed | insertion order |\n| Size | manual count | .size |\n| Iteration | awkward | .forEach, for...of |\n\n## Set\nA collection of **unique** values. Duplicate insertions are silently ignored.\n\n\`\`\`js\nconst s = new Set([1,2,2,3]);\ns.size; // 3\ns.has(2); // true\n[...s]; // [1, 2, 3]\n\`\`\``,
    tips: ['new Set(array) is the fastest way to deduplicate an array.','Map.get() returns undefined for missing keys — use .has() to check first.'],
    pitfalls: ['Object keys are always coerced to strings — Map preserves the original type.','WeakMap/WeakSet hold weak references — values can be garbage collected.'],
  },

  '14': {
    id: '14', title: 'Iterators & Generators', phase: 'JS Intermediate', difficulty: 'ENGINEER', xpReward: 250,
    briefing: `## Mission 14 — Iterators & Generators\n\nImplement a generator that produces a bounded telemetry sample stream — yielding one reading at a time without loading all data into memory.`,
    objectives: ['Write a generator function telemetryStream()','Yield at least 5 readings using a bounded for loop','Consume the generator with a for...of loop'],
    starterCode: `// MISSION 14: Iterators & Generators\nfunction* telemetryStream(count) {\n  for (let i = 0; i < count; i++) {\n    yield {\n      id: i,\n      value: +(Math.random() * 100).toFixed(2),\n      timestamp: Date.now() + i * 100,\n    };\n  }\n}\n\n// Consume lazily — only generates one reading at a time\nfor (const reading of telemetryStream(5)) {\n  console.log(\`Reading \${reading.id}: \${reading.value}\`);\n}\n`,
    testAssertion: `if (!code.includes('function*')) throw new Error('VIOLATION: Must use generator function*');
if (!code.includes('yield')) throw new Error('VIOLATION: Must use yield');
if (!code.includes('for') || !code.includes('of')) throw new Error('VIOLATION: Must consume with for...of');`,
    theory: `## Generators\nA generator is a function that can **pause** and **resume** execution:\n\`\`\`js\nfunction* counter() {\n  yield 1;  // pauses here, returns {value:1, done:false}\n  yield 2;  // pauses here, returns {value:2, done:false}\n  return 3; // returns {value:3, done:true}\n}\n\`\`\`\n\nGenerators are **lazy** — they only compute the next value when asked. This is critical for memory efficiency when dealing with large or infinite data streams (like satellite telemetry feeds).`,
    tips: ['for...of automatically calls .next() and stops when done:true.','Generators can be infinite — just ensure the consumer has a stopping condition.'],
    pitfalls: ['Forgetting the * in function* — without it, yield is just an identifier.','Generators are stateful — you cannot restart one; create a new instance instead.'],
  },

  '15': {
    id: '15', title: 'Prototype & Inheritance', phase: 'JS Intermediate', difficulty: 'ENGINEER', xpReward: 250,
    briefing: `## Mission 15 — Prototype Chain & Inheritance\n\nExtend the SystemFSM from Mission 5. Create a \`SafetyFSM\` subclass that overrides \`transition()\` to block entry into ERROR state without an emergency code.`,
    objectives: ['Create SafetyFSM extending SystemFSM','Override transition() to add safety check','Call super.transition() to delegate to parent when check passes','Demonstrate instanceof works correctly'],
    starterCode: `// MISSION 15: Prototype & Inheritance\nconst VALID_STATES = ['IDLE', 'EXECUTING', 'ERROR', 'SAFE_MODE'];\n\nclass SystemFSM {\n  #state = 'IDLE';\n  get currentState() { return this.#state; }\n  transition(newState) {\n    if (!VALID_STATES.includes(newState)) throw new Error(\`Invalid state: \${newState}\`);\n    console.log(\`\${this.#state} → \${newState}\`);\n    this.#state = newState;\n  }\n}\n\nclass SafetyFSM extends SystemFSM {\n  #emergencyCode;\n  constructor(emergencyCode) {\n    super();\n    this.#emergencyCode = emergencyCode;\n  }\n  transition(newState, code) {\n    if (newState === 'ERROR' && code !== this.#emergencyCode) {\n      throw new Error('ERROR state requires valid emergency code');\n    }\n    super.transition(newState);\n  }\n}\n\nconst fsm = new SafetyFSM('ABORT-911');\nfsm.transition('EXECUTING');\nfsm.transition('ERROR', 'ABORT-911');\nconsole.log('State:', fsm.currentState);\nconsole.log('instanceof SystemFSM:', fsm instanceof SystemFSM);\n`,
    testAssertion: `if (!code.includes('extends SystemFSM')) throw new Error('VIOLATION: SafetyFSM must extend SystemFSM');
if (!code.includes('super.transition')) throw new Error('VIOLATION: Must call super.transition()');`,
    theory: `## Prototype Chain\nEvery JS object has a \`[[Prototype]]\` link. When you access a property, JS walks up the chain until it finds it or hits null.\n\n\`\`\`js\nclass Animal { speak() { return 'sound'; } }\nclass Dog extends Animal {\n  speak() { return \`Woof! (also: \${super.speak()})\`; }\n}\n\`\`\`\n\n\`super\` refers to the parent class. \`instanceof\` checks the prototype chain — \`dog instanceof Animal\` is true.`,
    tips: ['Always call super() first in a subclass constructor before accessing this.','super.method() calls the parent version even when overriding.'],
    pitfalls: ['Forgetting super() in the constructor throws ReferenceError.','Private fields (#) are NOT inherited — each class manages its own private state.'],
  },
};

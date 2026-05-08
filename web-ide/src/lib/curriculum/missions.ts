export interface Mission {
  id: string;
  title: string;
  phase: string;
  difficulty: 'NOVICE' | 'APPRENTICE' | 'JOURNEYMAN' | 'ENGINEER' | 'SPECIALIST' | 'ARCHITECT' | 'MASTER';
  xpReward: number;
  briefing: string;
  objectives: string[];
  starterCode: string;
  testAssertion: string;
  theory?: string;
  tips?: string[];
  pitfalls?: string[];
}

export const missions: Record<string, Mission> = {
  '1': {
    id: '1',
    title: 'Comms Array Init',
    phase: 'JavaScript Fundamentals',
    difficulty: 'NOVICE',
    xpReward: 100,
    briefing: `## Mission 1 — Comms Array Init\n\n**Classification: UNCLASSIFIED // FOR TRAINING USE ONLY**\n\nWelcome to the Aerospace Software Engineering Program, Cadet.\n\nYour first assignment is to initialize the primary communication array. Mission Control requires a verified signal from your station before the next mission can be authorized.\n\nWrite a Node.js script that outputs a greeting string containing the word **"Mission"** to standard output.\n\n---\n\n### Aerospace Constraints Active\n- ❌ No \`while(true)\` unbounded loops\n- ✅ Use \`console.log()\` for output`,
    objectives: [
      'Output any string to standard output using console.log()',
      'Ensure the output contains the word "Mission"',
    ],
    starterCode: `// MISSION 1: Comms Array Init\nconsole.log('Mission Control: Signal nominal. Ready for launch.');\n`,
    testAssertion: `
      if (!code.includes('console.log')) throw new Error('VIOLATION: Missing console.log');
      if (!code.includes('Mission')) throw new Error('VIOLATION: Output must contain "Mission"');
    `,
    theory: `## How JavaScript Output Works\n\nWhen JavaScript runs in Node.js, it has access to the global \`console\` object. This object has methods that write to **stdout** (standard output) and **stderr** (standard error).\n\n\`\`\`js\nconsole.log('Hello');   // stdout — normal output\nconsole.error('Oops');  // stderr — error output\n\`\`\`\n\n### What is a string?\nA string is a sequence of characters wrapped in quotes:\n\`\`\`js\n'single quotes work'\n"double quotes work"\n\`template literals work\`\n\`\`\`\n\n### Execution model\nNode.js reads your file top-to-bottom and executes each statement in order. When you call \`console.log()\`, it immediately writes to the terminal and moves to the next line.\n\n### Why this matters at NASA\nEvery embedded system — from a Mars rover to a satellite — has a mechanism to write diagnostic output. At NASA JPL, engineers call this **telemetry**. Learning \`console.log\` is learning the simplest form of telemetry.`,
    tips: [
      'Click anywhere inside the editor box first, then start typing.',
      "Use single quotes 'like this' or double quotes \"like this\" — both work for strings.",
      'You can log multiple values: console.log("a", "b", 42)',
      'Press Ctrl+Space inside the editor to trigger autocomplete suggestions.',
    ],
    pitfalls: [
      'Forgetting the parentheses: console.log is a function — it needs ().',
      'Forgetting the closing quote — every opening quote needs a matching closing quote.',
      'JavaScript is case-sensitive: Console.Log will throw a ReferenceError.',
    ],
  },

  '2': {
    id: '2',
    title: 'Telemetry Filter',
    phase: 'ES6+ Mechanics',
    difficulty: 'APPRENTICE',
    xpReward: 150,
    briefing: `## Mission 2 — Telemetry Filter\n\n**Classification: UNCLASSIFIED // FOR TRAINING USE ONLY**\n\nSensors on Orbital Platform 7 are transmitting raw numeric telemetry readings. Many values fall below the minimum threshold for a valid signal lock.\n\nYou must process the array using **ES6+ functional methods** and return only values **≥ 10**.\n\n---\n\n### Aerospace Constraints Active\n- ❌ Recursion is prohibited — use functional array methods\n- ✅ Use \`.filter()\` to isolate valid signals`,
    objectives: [
      'Filter the telemetry array to keep only values ≥ 10',
      'Use the ES6 .filter() method',
      'Log the resulting filtered array',
    ],
    starterCode: `// MISSION 2: Telemetry Filter\nconst telemetry = [4, 15, 8, 23, 2, 42, 7, 11, 99];\n\n// TODO: Filter to keep only valid signals (values >= 10)\nconst validSignals = telemetry; // fix this line\n\nconsole.log('Valid signals:', validSignals);\n`,
    testAssertion: `
      if (!code.includes('.filter')) throw new Error('VIOLATION: Must use .filter()');
      if (!code.includes('console.log')) throw new Error('VIOLATION: Must log the results');
    `,
    theory: `## Arrays and Higher-Order Functions\n\nAn **array** is an ordered list of values:\n\`\`\`js\nconst nums = [1, 2, 3, 4, 5];\n\`\`\`\n\n### .filter()\nReturns a **new array** containing only elements where the callback returns \`true\`:\n\`\`\`js\nconst evens = nums.filter(n => n % 2 === 0);\n// [2, 4]\n\`\`\`\n\nThe arrow function \`n => n % 2 === 0\` is called for every element. If it returns true, that element is kept.\n\n### Arrow Functions\n\`\`\`js\n// Traditional\nfunction double(x) { return x * 2; }\n\n// Arrow — shorter, same result\nconst double = x => x * 2;\n\`\`\`\n\n### Why no recursion?\nNASA Power of 10 Rule 2: all loops must have a **provable upper bound**. Recursive functions can lead to stack overflows if not carefully bounded. Functional array methods like \`.filter()\` are inherently bounded by the array length.`,
    tips: [
      'The filter callback receives each element as its argument: telemetry.filter(value => ...)',
      'Use >= to mean "greater than or equal to": value >= 10',
      '.filter() does NOT modify the original array — it returns a brand new one.',
      'You can chain methods: arr.filter(...).map(...)',
    ],
    pitfalls: [
      'Confusing .filter() with .map() — filter removes elements, map transforms them.',
      'Mutating the original array with a for loop instead of returning a new one.',
      'Forgetting the return condition — filter(n => { n > 10 }) returns undefined (missing return keyword).',
    ],
  },

  '3': {
    id: '3',
    title: 'Async Command Relay',
    phase: 'Promises & Async/Await',
    difficulty: 'JOURNEYMAN',
    xpReward: 200,
    briefing: `## Mission 3 — Async Command Relay\n\n**Classification: SENSITIVE // CLEARED PERSONNEL ONLY**\n\nThe Deep Space Relay Network requires you to simulate an asynchronous command dispatch. Real spacecraft commands take time — they must await signal transit and acknowledgment.\n\nWrite an \`async\` function that awaits a 500ms delay then returns an acknowledgment string.\n\n---\n\n### Aerospace Constraints Active\n- ❌ No \`.then()\` chaining — use \`async/await\` syntax only\n- ✅ Wrap \`await\` calls in \`try/catch\` (Power of 10 Rule 6)`,
    objectives: [
      'Declare an async function named sendCommand',
      'Use await with a Promise-based delay',
      'Wrap the await in a try/catch block',
      'Log the acknowledgment result',
    ],
    starterCode: `// MISSION 3: Async Command Relay\nconst delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));\n\nasync function sendCommand(commandCode) {\n  // TODO: await the delay (500ms)\n  // Wrap in try/catch — Power of 10 mandates checking all return values\n  return 'ACK: Command received';\n}\n\nsendCommand('THRUSTER_FIRE_SEQ_7')\n  .then(ack => console.log(ack))\n  .catch(err => console.error('RELAY FAILURE:', err.message));\n`,
    testAssertion: `
      if (!code.includes('async function')) throw new Error('VIOLATION: Must use async function');
      if (!code.includes('await')) throw new Error('VIOLATION: Must use await');
      if (!code.includes('try') || !code.includes('catch')) throw new Error('VIOLATION: Power of 10 Rule 6 requires try/catch');
    `,
    theory: `## The JavaScript Event Loop\n\nJavaScript is **single-threaded** — it can only do one thing at a time. So how does it handle waiting for network requests or timers without freezing?\n\nThe answer is the **Event Loop**.\n\nWhen you call \`setTimeout\`, the timer is offloaded to the browser/Node.js runtime. JavaScript keeps executing other code. When the timer fires, its callback is placed in the **task queue** and the event loop picks it up when the call stack is empty.\n\n### Promises\nA \`Promise\` represents a value that will be available in the future:\n\`\`\`js\nconst p = new Promise((resolve, reject) => {\n  setTimeout(() => resolve('done!'), 1000);\n});\n\`\`\`\n\n### async/await\nSyntactic sugar that makes Promises read like synchronous code:\n\`\`\`js\nasync function fetchData() {\n  try {\n    const result = await somePromise();\n    console.log(result);\n  } catch (err) {\n    console.error(err);\n  }\n}\n\`\`\`\n\nThe \`await\` keyword **pauses** execution of that function until the Promise resolves — but it does NOT block the entire program.`,
    tips: [
      'async functions always return a Promise — even if you return a plain value.',
      'await can only be used INSIDE an async function.',
      'try/catch around await catches both synchronous errors and rejected Promises.',
      'Use console.log() inside the async function to see intermediate values.',
    ],
    pitfalls: [
      'Using await at the top level outside an async function — this is a syntax error in older Node versions.',
      'Forgetting that .catch() on the outer call handles errors from the returned Promise, not from inside.',
      'Not awaiting a Promise — the function returns immediately with a pending Promise object.',
    ],
  },

  '4': {
    id: '4',
    title: 'Payload Validator',
    phase: 'Higher-Order Functions',
    difficulty: 'JOURNEYMAN',
    xpReward: 200,
    briefing: `## Mission 4 — Payload Validator\n\n**Classification: SENSITIVE // CLEARED PERSONNEL ONLY**\n\nIncoming cargo manifests must be validated. Each payload item has a \`mass\` (kg) and \`critical\` flag.\n\nUse higher-order functions to:\n1. Calculate **total mass** using \`.reduce()\`\n2. Verify **all critical payloads** are present using \`.every()\`\n\n---\n\n### Aerospace Constraints Active\n- ❌ No \`for\` loops — functional methods only\n- ✅ Use \`.reduce()\` and \`.every()\``,
    objectives: [
      'Use .reduce() to sum the total mass',
      'Use .every() to verify all critical items',
      'Log both results clearly',
    ],
    starterCode: `// MISSION 4: Payload Validator\nconst manifest = [\n  { id: 'LIFE_SUPPORT', mass: 42.5, critical: true },\n  { id: 'FUEL_CELLS', mass: 120.0, critical: true },\n  { id: 'FOOD_RATIONS', mass: 18.3, critical: false },\n  { id: 'COMM_ARRAY', mass: 8.7, critical: true },\n];\n\n// TODO: Use .reduce() to calculate total mass\nconst totalMass = 0;\n\n// TODO: Use .every() to verify all critical items present\nconst allCriticalPresent = false;\n\nconsole.log('Total mass (kg):', totalMass);\nconsole.log('All critical payloads:', allCriticalPresent);\n`,
    testAssertion: `
      if (!code.includes('.reduce')) throw new Error('VIOLATION: Must use .reduce()');
      if (!code.includes('.every')) throw new Error('VIOLATION: Must use .every()');
    `,
    theory: `## Advanced Array Methods\n\n### .reduce()\nCollapses an array into a single value by accumulating results:\n\`\`\`js\nconst sum = [1, 2, 3].reduce((acc, val) => acc + val, 0);\n// acc starts at 0 (the initial value)\n// iteration 1: acc=0 + val=1 → 1\n// iteration 2: acc=1 + val=2 → 3\n// iteration 3: acc=3 + val=3 → 6\n\`\`\`\n\nTo sum a field from objects:\n\`\`\`js\nconst total = items.reduce((acc, item) => acc + item.mass, 0);\n\`\`\`\n\n### .every()\nReturns \`true\` only if **all** elements pass the test:\n\`\`\`js\nconst allAdults = people.every(p => p.age >= 18);\n\`\`\`\n\n### .some()\nReturns \`true\` if **at least one** element passes (opposite of every):\n\`\`\`js\nconst hasAdmin = users.some(u => u.role === 'admin');\n\`\`\``,
    tips: [
      'reduce() takes two arguments: the callback and an initial value. Always provide the initial value (0 for sums).',
      'The reduce callback gets (accumulator, currentValue) — name them clearly.',
      '.every() short-circuits — it stops as soon as it finds one false.',
      'Chain methods: manifest.filter(x => x.critical).every(x => x.mass > 0)',
    ],
    pitfalls: [
      'Forgetting the initial value in reduce() — causes bugs when the array is empty.',
      'Mutating the accumulator object directly instead of returning a new value.',
      'Confusing .every() (all must pass) with .some() (at least one must pass).',
    ],
  },

  '5': {
    id: '5',
    title: 'State Machine Stub',
    phase: 'OOP & Classes',
    difficulty: 'ENGINEER',
    xpReward: 250,
    briefing: `## Mission 5 — State Machine Stub\n\n**Classification: SECRET // LEVEL 3 CLEARANCE REQUIRED**\n\nThe spacecraft onboard computer uses a Finite State Machine (FSM) to manage its lifecycle. You must implement a simplified FSM class managing states: \`IDLE\`, \`EXECUTING\`, and \`ERROR\`.\n\n---\n\n### Aerospace Constraints Active\n- ✅ Use ES6 \`class\` with a \`#state\` private field\n- ✅ Include a \`get currentState()\` getter\n- ❌ No global variables for state — all state must be encapsulated`,
    objectives: [
      'Define class SystemFSM with a private #state field initialized to "IDLE"',
      'Implement get currentState() getter',
      'Implement transition(newState) with validation',
      'Log each state transition',
    ],
    starterCode: `// MISSION 5: State Machine Stub\nconst VALID_STATES = ['IDLE', 'EXECUTING', 'ERROR'];\n\nclass SystemFSM {\n  // TODO: Add private #state field initialized to 'IDLE'\n\n  get currentState() {\n    // TODO: return the private state\n  }\n\n  transition(newState) {\n    // TODO: validate, log, update #state\n  }\n}\n\nconst fsm = new SystemFSM();\nconsole.log('Initial:', fsm.currentState);\nfsm.transition('EXECUTING');\nconsole.log('After:', fsm.currentState);\n`,
    testAssertion: `
      if (!code.includes('class SystemFSM')) throw new Error('VIOLATION: Must define class SystemFSM');
      if (!code.includes('#state')) throw new Error('VIOLATION: Must use private #state field');
      if (!code.includes('get currentState')) throw new Error('VIOLATION: Must implement getter');
      if (!code.includes('transition')) throw new Error('VIOLATION: Must implement transition()');
    `,
    theory: `## Object-Oriented Programming & Classes\n\nA **class** is a blueprint for creating objects with shared structure and behaviour:\n\`\`\`js\nclass Counter {\n  #count = 0;          // private field\n\n  get value() {        // getter — read-only access\n    return this.#count;\n  }\n\n  increment() {\n    this.#count++;\n  }\n}\n\nconst c = new Counter();\nc.increment();\nconsole.log(c.value); // 1\n\`\`\`\n\n### Private Fields (#)\nThe \`#\` prefix makes a field inaccessible outside the class. This enforces **encapsulation** — a core aerospace principle where internal state can only be changed through controlled transitions.\n\n### Finite State Machines\nAn FSM has:\n- A finite set of **states** (IDLE, EXECUTING, ERROR)\n- **Transitions** — rules for moving between states\n- An **initial state**\n\nFSMs eliminate "impossible states" — e.g. you can't be IDLE and EXECUTING at the same time.`,
    tips: [
      'Private fields must be declared at the top of the class body: #state = "IDLE"',
      'Getters look like methods but are accessed like properties: fsm.currentState (no parentheses)',
      'Use VALID_STATES.includes(newState) to validate before transitioning.',
      'throw new Error() inside transition() will abort the transition with a clear message.',
    ],
    pitfalls: [
      'Trying to access #state from outside the class — this is a SyntaxError by design.',
      'Calling the getter like a method: fsm.currentState() — getters have no parentheses.',
      'Forgetting to return from the getter.',
    ],
  },

  '6': {
    id: '6',
    title: 'Type Guard Module',
    phase: 'Runtime Type Safety',
    difficulty: 'SPECIALIST',
    xpReward: 300,
    briefing: `## Mission 6 — Type Guard Module\n\n**Classification: SECRET // LEVEL 4 CLEARANCE REQUIRED**\n\nMission-critical software cannot afford runtime type errors. Write a **runtime type guard** function that validates the shape of incoming sensor data using assertions.\n\nThis is NASA Power of 10 Rule 5 in action: assertion-dense code.\n\n---\n\n### Aerospace Constraints Active\n- ✅ Use \`typeof\` for runtime type checking\n- ✅ Throw \`TypeError\` with descriptive messages\n- ✅ Comment every guard with what it protects against`,
    objectives: [
      'Write isSensorReading(data) that validates a sensor object',
      'Check data.id is a string, data.value is a number, data.timestamp is a number',
      'Throw a descriptive TypeError for each invalid field',
    ],
    starterCode: `// MISSION 6: Type Guard Module\nfunction isSensorReading(data) {\n  // TODO: Check typeof data === 'object' && data !== null\n  // TODO: Check data.id is a string\n  // TODO: Check data.value is a number\n  // TODO: Check data.timestamp is a number\n  return true;\n}\n\nconst valid = { id: 'GYRO_X', value: 0.0042, timestamp: Date.now() };\nconst invalid = { id: 123, value: 'unknown', timestamp: null };\n\ntry {\n  isSensorReading(valid);\n  console.log('PASS: Valid reading accepted');\n  isSensorReading(invalid);\n} catch (err) {\n  console.log('GUARD ACTIVATED:', err.message);\n}\n`,
    testAssertion: `
      if (!code.includes('function isSensorReading')) throw new Error('VIOLATION: Must define isSensorReading');
      if (!code.includes('typeof')) throw new Error('VIOLATION: Must use typeof for type checking');
      if (!code.includes('TypeError') && !code.includes('throw')) throw new Error('VIOLATION: Must throw TypeError');
    `,
    theory: `## Runtime Type Safety in JavaScript\n\nTypeScript catches type errors at **compile time**. But once compiled, JavaScript has no type information at runtime. Data from APIs, sensors, or users must be validated manually.\n\n### typeof operator\nReturns a string describing the type:\n\`\`\`js\ntypeof 'hello'   // 'string'\ntypeof 42        // 'number'\ntypeof true      // 'boolean'\ntypeof null      // 'object' ← famous JS quirk!\ntypeof undefined // 'undefined'\ntypeof {}        // 'object'\ntypeof []        // 'object'\n\`\`\`\n\n### Type Guard Pattern\n\`\`\`js\nfunction isUser(data) {\n  if (typeof data !== 'object' || data === null)\n    throw new TypeError('Expected an object');\n  if (typeof data.name !== 'string')\n    throw new TypeError('name must be a string');\n  return true;\n}\n\`\`\`\n\n### Why this matters\nThe Mars Climate Orbiter was lost because one system sent data in imperial units and another expected metric. Runtime validation would have caught this mismatch immediately.`,
    tips: [
      'Always check for null separately — typeof null is "object" which is a JS historical quirk.',
      'Be specific in your error messages: say WHICH field failed and WHAT was expected.',
      'You can use "in" operator to check if a key exists: "id" in data',
      'Guard early and return/throw early — do not nest all checks inside one big if.',
    ],
    pitfalls: [
      'typeof null === "object" — always add a separate null check.',
      'Arrays also return "object" for typeof — use Array.isArray() to distinguish.',
      'Checking value !== undefined is not the same as typeof value === "number".',
    ],
  },

  '7': {
    id: '7',
    title: 'Formal Spec Proof',
    phase: 'Formal Verification Intro',
    difficulty: 'MASTER',
    xpReward: 500,
    briefing: `## Mission 7 — Formal Spec Proof\n\n**Classification: TOP SECRET // LEVEL 5 CLEARANCE REQUIRED**\n\nYou have reached the apex of the Engineering Program. This mission introduces **loop invariant verification** — the mathematical technique used to formally prove algorithm correctness.\n\nImplement a bounded binary search with explicit invariant assertions.\n\n---\n\n### Aerospace Constraints Active\n- ✅ Bounded \`while\` loop with \`MAX_ITERATIONS\` limit\n- ✅ Add \`// INVARIANT:\` comments\n- ✅ Use \`console.assert()\` to enforce the bound`,
    objectives: [
      'Implement binarySearch(arr, target) with a bounded while loop',
      'Add // INVARIANT: comments describing the loop invariant',
      'Use console.assert() to verify the bound each iteration',
      'Return index if found, -1 if not',
    ],
    starterCode: `// MISSION 7: Formal Spec Proof\nfunction binarySearch(arr, target) {\n  let low = 0;\n  let high = arr.length - 1;\n  const MAX_ITERATIONS = Math.floor(Math.log2(arr.length)) + 1;\n  let iterations = 0;\n\n  // INVARIANT: If target exists, it must be within arr[low..high]\n  while (low <= high) {\n    // TODO: Assert the iteration bound has not been exceeded\n    // console.assert(iterations <= MAX_ITERATIONS, 'BOUND VIOLATION');\n    iterations++;\n\n    const mid = Math.floor((low + high) / 2);\n    if (arr[mid] === target) return mid;\n    if (arr[mid] < target) {\n      low = mid + 1;\n    } else {\n      high = mid - 1;\n    }\n  }\n  return -1;\n}\n\nconst sorted = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];\nconsole.log('Find 23:', binarySearch(sorted, 23)); // 5\nconsole.log('Find 50:', binarySearch(sorted, 50)); // -1\n`,
    testAssertion: `
      if (!code.includes('function binarySearch')) throw new Error('VIOLATION: Must define binarySearch');
      if (!code.includes('INVARIANT')) throw new Error('VIOLATION: Must include // INVARIANT: comments');
      if (!code.includes('console.assert')) throw new Error('VIOLATION: Must use console.assert() for bound enforcement');
      if (!code.includes('MAX_ITERATIONS')) throw new Error('VIOLATION: Loop must have a provable bound');
    `,
    theory: `## Formal Verification & Loop Invariants\n\nA **loop invariant** is a logical condition that is true:\n- Before the loop starts\n- After every iteration\n- After the loop ends\n\nIf you can prove this, you have mathematically proven the algorithm is correct.\n\n### Binary Search Invariant\n\`\`\`\nINVARIANT: If target ∈ arr, then target ∈ arr[low..high]\n\`\`\`\n\nAt each step, we check the midpoint. If it's too small, we move \`low\` up. If too big, we move \`high\` down. The invariant holds because we only discard elements that cannot equal target.\n\n### Why log₂(n)?\nEach iteration halves the search space. Starting with n elements:\n- After 1 iteration: n/2\n- After 2 iterations: n/4\n- After k iterations: n/2^k\n\nWhen n/2^k = 1, we've found it or exhausted the array. Solving for k: **k = log₂(n)**.\n\nThis is the provable upper bound — no matter how large the array, binary search on 1 billion sorted elements takes at most 30 iterations.`,
    tips: [
      'console.assert(condition, message) only throws if condition is FALSE — it is silent when passing.',
      'Uncomment the assert line inside the loop to enable the bound check.',
      'The INVARIANT comment is not just documentation — it is your formal specification.',
      'Test with edge cases: empty array, single element, target at first/last position.',
    ],
    pitfalls: [
      'Integer overflow in mid calculation: use Math.floor((low + high) / 2), not (low + high) >> 1 in JS.',
      'Infinite loop if you forget to update low or high inside the conditional branches.',
      'Off-by-one: use low <= high (not low < high) or you will miss single-element arrays.',
    ],
  },
};

export const missionEdges = [
  { id: 'e1-2', source: '1', target: '2' },
  { id: 'e2-3', source: '2', target: '3' },
  { id: 'e2-4', source: '2', target: '4' },
  { id: 'e3-5', source: '3', target: '5' },
  { id: 'e4-5', source: '4', target: '5' },
  { id: 'e5-6', source: '5', target: '6' },
  { id: 'e5-7', source: '5', target: '7' },
];

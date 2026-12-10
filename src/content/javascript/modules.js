import { ask } from "@/content/ask";

const lesson = {
  id: "modules",
  title: "Modules",
  minutes: 4,
  body: [
    "Real projects split code into files. Each file is a module: it exports what others may use and imports what it needs.",
    "Write `export function add() {}` in one file and `import { add } from \"./math.js\"` in another.",
    { note: "The editor here runs one file, so the example keeps the \"module\" in an object." },
  ],
  code: `// math.js would say: export const add = (a, b) => a + b;
const math = {
  add: (a, b) => a + b,
  half: (n) => n / 2,
};

// main.js would say: import { add, half } from "./math.js";
const { add, half } = math;

console.log(add(2, 3));
console.log(half(10));`,
  quiz: [
    ask("What makes a function usable by other files?", ["`export`", "`return`"], 0, "Only exported names can be imported."),
    ask("Why split code into modules?", ["Easier to manage and reuse", "It changes the language"], 0, "Small files are easier to read."),
  ],
};

export default lesson;

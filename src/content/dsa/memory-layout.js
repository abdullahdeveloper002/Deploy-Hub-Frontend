import { ask } from "@/content/ask";

const lesson = {
  id: "memory-layout",
  title: "How a program uses memory",
  minutes: 8,
  body: [
    { definition: "Memory (RAM) is the fast, temporary storage where a running program keeps its code and its data." },
    "When a program starts, its code is loaded into memory. Memory is then used in different areas, and each area has its own job.",
    "Languages such as C let you see these areas. JavaScript looks after them for you, but knowing them explains many things, such as why a function that never stops calling itself crashes.",
    {
      cells: ["code", "set", "unset", "heap", "stack"],
      under: ["program", "globals", "globals", "grows", "grows"],
      caption: "The five areas of a C program. `set` and `unset` hold global variables with and without a starting value.",
    },

    { heading: "The five areas" },
    {
      table: [
        ["Area", "What it holds"],
        ["Code segment", "The instructions of the program"],
        ["Initialized data", "Global and static variables that were given a value"],
        ["Uninitialized data", "Global and static variables with no value yet. They start as zero"],
        ["Stack", "One block for each function call that has not finished, with its local variables"],
        ["Heap", "Memory the program asks for while it runs. This is called dynamic memory"],
      ],
    },
    "The stack and the heap grow and shrink while the program runs. In C you take heap memory with `malloc` and give it back with `free`. In JavaScript, objects and arrays are created for you, and a part called the garbage collector frees them when nothing can reach them.",

    { heading: "References: JavaScript's pointers" },
    "A pointer is a value that says where something else is, like an address written on a slip of paper.",
    "JavaScript has no pointer syntax. But a variable that holds an object or an array really holds a reference, which works like a pointer. Copying the variable copies the address, not the object.",
    {
      graph: { nodes: { a: [0, 0], b: [0, 1], "{ n: 5 }": [2, 0.5] }, edges: [["a", "{ n: 5 }"], ["b", "{ n: 5 }"]], directed: true },
      caption: "After `const b = a`, two names point to one object.",
    },

    { heading: "Syntax" },
    { syntax: `let count = 5;              // a simple value
const box = { n: 5 };       // an object, reached by a reference
const same = box;           // a second reference to the same object
const copy = { ...box };    // a new object` },
    {
      table: [
        ["Part", "What it means"],
        ["`count`", "Holds the number itself"],
        ["`box`", "Holds a reference to the object"],
        ["`same`", "Points to the same object as `box`"],
        ["`{ ...box }`", "Makes a new object with the same properties"],
      ],
    },

    { heading: "How the call stack works" },
    {
      list: [
        "Calling a function puts a new block on top of the stack.",
        "The block holds that call's local variables.",
        "When the function returns, its block is removed.",
        "The program goes on in the block below.",
        "Too many unfinished calls fill the stack, and the program stops with an error.",
      ],
    },
    {
      cells: ["main", "greet", "format"],
      under: ["1st", "2nd", "top"],
      mark: [2],
      caption: "`main` called `greet`, which called `format`. The newest call finishes first.",
    },

    { heading: "Examples" },
    "A number is copied, so changing the copy leaves the first one alone.",
    {
      code: `let a = 5;
let b = a;
b++;

console.log(a, b);`,
      output: "5 6",
    },
    "An object is shared. Spread makes a real copy of the top level.",
    {
      code: `const first = { score: 5 };
const second = first;
second.score = 10;
console.log(first.score);

const third = { ...first };
third.score = 0;
console.log(first.score, third.score);`,
      output: "10\n10 0",
    },
    "Each call waits on the stack until the call above it returns.",
    {
      code: `function format() {
  console.log("format runs");
}

function greet() {
  console.log("greet starts");
  format();
  console.log("greet ends");
}

greet();`,
      output: "greet starts\nformat runs\ngreet ends",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Thinking `const b = a` copies an array. It copies only the reference.",
        "Thinking `const` stops an object from changing. It only stops the name from pointing to something else.",
        "Mixing up the memory heap with the heap data structure. They only share a name.",
        "Keeping references to large data you no longer need. The garbage collector cannot free it.",
      ],
    },
    { note: "This is a simple picture. The JavaScript engine decides where each value really lives, but this model predicts what your code does." },
  ],
  code: `const original = [1, 2, 3];
const same = original;
const copy = [...original];

same.push(4);
copy.push(99);

console.log("original:", original);
console.log("copy:", copy);
console.log(same === original, copy === original);`,
  quiz: [
    ask("Which area holds a block for each function call that has not finished?", ["The stack", "The code segment", "The heap"], 0, "The newest call is on top."),
    ask("Where does dynamic memory come from?", ["The code segment", "The heap", "The initialized data area"], 1, "It is requested while the program runs."),
    ask("`const a = [1]; const b = a; b.push(2);` What is `a`?", ["`[1]`", "`[2]`", "`[1, 2]`"], 2, "Both names point to the same array."),
    ask("Who frees unused objects in JavaScript?", ["You, with `free`", "The garbage collector", "Nobody"], 1, "It removes objects that can no longer be reached."),
  ],
};

export default lesson;

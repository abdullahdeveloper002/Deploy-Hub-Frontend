import { ask } from "@/content/ask";

const lesson = {
  id: "what-is-dsa",
  title: "What are data structures and algorithms?",
  minutes: 6,
  body: [
    { definition: "A data structure is a way of arranging data so that a program can use it well. An algorithm is a list of steps that solves a problem." },
    "They are two different things that work together. The data structure holds the data. The algorithm does something with it.",
    "You may have used both already. An array is a data structure. A loop that finds the biggest number in it is an algorithm.",
    { flow: ["Data in a structure", "Algorithm", "Answer"], caption: "An algorithm works on stored data to produce an answer." },

    { heading: "Kinds of data structures" },
    {
      tree: ["Data", ["Linear", "Array", "List"], ["Branched", "Tree", "Graph"]],
      caption: "Linear structures keep items in a line. Branched ones let one item connect to several. Stacks and queues are linear too.",
    },
    {
      table: [
        ["Structure", "Idea", "Everyday use"],
        ["Array", "Items in numbered places", "A shopping list"],
        ["Linked list", "Each item points to the next", "A playlist"],
        ["Stack", "Last in, first out", "Undo"],
        ["Queue", "First in, first out", "Print jobs"],
        ["Tree", "Items below other items", "Folders"],
        ["Graph", "Items joined in any way", "A road map"],
      ],
    },

    { heading: "Syntax" },
    "Most algorithms look like a function: data goes in, steps run, an answer comes out.",
    { syntax: `function solve(data) {   // input
  // steps that work on the data
  return answer;         // output
}` },
    {
      table: [
        ["Part", "What it means"],
        ["`data`", "The input, kept in a data structure"],
        ["The steps", "The algorithm itself"],
        ["`return answer`", "The result of the problem"],
      ],
    },

    { heading: "Why learn them" },
    {
      list: [
        "The right choice can make a slow program fast.",
        "It can also save memory.",
        "You learn to break a problem into clear steps.",
        "Job interviews for programmers often ask about them.",
      ],
    },

    { heading: "Examples" },
    "Here the data structure is an array and the algorithm is a loop that remembers the biggest value.",
    {
      code: `const scores = [62, 88, 45, 91, 70];
let best = scores[0];

for (const score of scores) {
  if (score > best) best = score;
}

console.log(best);`,
      output: "91",
    },
    "The same data can be stored in different ways. With an array you search item by item. With an object you ask for the name directly.",
    {
      code: `const list = [["Sara", "111"], ["Muhammad Abdullah", "222"]];
const found = list.find(([name]) => name === "Muhammad Abdullah");
console.log(found[1]);

const book = { "Sara": "111", "Muhammad Abdullah": "222" };
console.log(book["Muhammad Abdullah"]);`,
      output: "222\n222",
    },
    "The same problem can have a slow and a fast algorithm. Both add the numbers from 1 to 100, but the second one does it in one step.",
    {
      code: `let total = 0;
for (let i = 1; i <= 100; i++) total += i;

const quick = (100 * 101) / 2;

console.log(total, quick);`,
      output: "5050 5050",
    },

    { heading: "Words you will also hear" },
    {
      table: [
        ["Term", "Meaning"],
        ["Database", "Information kept in permanent storage, organised so it is quick to read and change"],
        ["Data warehouse", "A very large store of old data from many places, kept for analysis"],
        ["Big data", "Data so large or complex that ordinary tools cannot handle it"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Thinking DSA is a programming language. The ideas work in every language.",
        "Learning code by heart without drawing how it works.",
        "Choosing a structure before asking what you need to do with the data.",
        "Mixing up a database, which stores data for the long term, with a data structure, which a running program uses in memory.",
      ],
    },
    { note: "This course uses JavaScript. The same ideas work in C, Java, Python and other languages." },
  ],
  code: `const marks = [55, 80, 67, 92, 40];

let total = 0;
let best = marks[0];

for (const mark of marks) {
  total += mark;
  if (mark > best) best = mark;
}

console.log("Average:", total / marks.length);
console.log("Best:", best);`,
  quiz: [
    ask("What is a data structure?", ["A way of arranging data", "A programming language", "A kind of computer"], 0, "It decides how the data is kept."),
    ask("What is an algorithm?", ["A place to keep files", "A list of steps that solves a problem", "A type of variable"], 1, "It works on data to reach an answer."),
    ask("Which of these is a data structure?", ["A loop", "An `if` statement", "A queue"], 2, "A queue holds data and sets the order it leaves."),
    ask("What does a database do?", ["Keeps information in permanent storage", "Runs only one loop", "Draws charts"], 0, "Its data stays after the program stops."),
  ],
};

export default lesson;

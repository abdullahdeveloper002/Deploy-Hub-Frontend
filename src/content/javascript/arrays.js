import { ask } from "@/content/ask";

const lesson = {
  id: "arrays",
  title: "Arrays",
  minutes: 7,
  body: [
    { definition: "An array is a value that holds many values in order. Each value is called an item or element, and each has a numbered position called an index." },
    "An array is an ordered list. Positions start at 0.",
    "An array can grow and shrink while the program runs.",

    { heading: "Syntax" },
    { syntax: "const list = [item1, item2, item3];\n\nlist[0]\nlist[0] = newValue;\nlist.length" },
    {
      table: [
        ["Part", "What it means"],
        ["`[ ]`", "Creates the array"],
        ["`item1, item2`", "The values, separated by commas"],
        ["`list[0]`", "The item at index 0, which is the first"],
        ["`list[0] = newValue`", "Replaces that item"],
        ["`list.length`", "How many items there are"],
      ],
    },

    { heading: "When to use arrays" },
    {
      list: [
        "To keep a list, such as tasks, names or prices.",
        "When the order of the items matters.",
        "When you want to run the same code for every item.",
      ],
    },

    { heading: "Examples" },
    "The last item is at `length - 1`. `at(-1)` is a short way to get it.",
    {
      code: `const colors = ["red", "green", "blue"];
console.log(colors[0]);
console.log(colors[colors.length - 1]);
console.log(colors.at(-1));
console.log(colors[3]);`,
      output: "red\nblue\nblue\nundefined",
    },
    "`push` and `pop` work at the end. `unshift` and `shift` work at the start.",
    {
      code: `const queue = ["Ben", "Cara"];
queue.push("Dan");
queue.unshift("Ana");
console.log(queue);
console.log(queue.shift());
console.log(queue.pop());
console.log(queue);`,
      output: `["Ana","Ben","Cara","Dan"]\nAna\nDan\n["Ben","Cara"]`,
    },
    "`splice` changes the array: here it removes one item at index 1 and puts a new one there. `slice` only copies a part.",
    {
      code: `const days = ["Mon", "Wed", "Wed", "Thu"];
days.splice(1, 1, "Tue");
console.log(days);
console.log(days.slice(0, 2));`,
      output: `["Mon","Tue","Wed","Thu"]\n["Mon","Tue"]`,
    },

    { heading: "Array method reference" },
    {
      table: [
        ["Method", "Does"],
        ["`push` / `pop`", "Add or remove at the end"],
        ["`unshift` / `shift`", "Add or remove at the start"],
        ["`splice`", "Remove, replace or insert in the middle"],
        ["`slice`", "Copy a part into a new array"],
        ["`concat`", "Join arrays into a new array"],
        ["`includes`", "Check whether a value is in the array"],
        ["`indexOf`", "Find the index of a value, or `-1`"],
        ["`join`", "Turn the array into a string"],
        ["`reverse`", "Turn the order around (changes the array)"],
        ["`map`", "Make a new array by changing each item"],
        ["`filter`", "Keep the items that pass a test"],
        ["`reduce`", "Combine everything into one value"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Reading `list[list.length]`. It is always `undefined`.",
        "Writing `const copy = list`. Both names point to the same array. Copy with `[...list]`.",
        "Comparing arrays with `===`. It checks whether they are the same array, not whether the items match.",
      ],
    },
    { note: "A `const` array can still be changed with `push` and other methods. You only cannot give the name a different array." },
  ],
  code: `const numbers = [3, 8, 1, 9];

console.log(numbers[0]);
console.log(numbers.length);

numbers.push(5);
console.log(numbers);

console.log(numbers.map((n) => n * 2));
console.log(numbers.filter((n) => n > 4));
console.log(numbers.reduce((total, n) => total + n, 0));`,
  quiz: [
    ask("What is the index of the first item?", ["`1`", "`0`", "`-1`"], 1, "Arrays count from zero."),
    ask("Which keeps only some items?", ["`map`", "`filter`", "`push`"], 1, "`filter` keeps items where the test is true."),
    ask("Which adds an item to the end of an array?", ["`push`", "`shift`", "`slice`"], 0, "`push` changes the array by adding at the end."),
    ask("After `const a = [1]; const b = a; b.push(2);`, what is `a.length`?", ["`1`", "`0`", "`2`"], 2, "`a` and `b` are the same array."),
  ],
};

export default lesson;

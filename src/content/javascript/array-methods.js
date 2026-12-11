import { ask } from "@/content/ask";

const lesson = {
  id: "array-methods",
  title: "Array methods",
  minutes: 8,
  body: [
    { definition: "A method is a function that belongs to a value. Array methods are built-in tools for working with the items of an array." },
    "Array methods take a function and run it for each item. A function that you give to another function is called a callback.",
    "They often replace a longer loop and say clearly what you want to do.",

    { heading: "Syntax" },
    { syntax: "array.method((item, index) => {\n  return result;\n});" },
    {
      table: [
        ["Part", "What it means"],
        ["`array`", "The list you work on"],
        ["`method`", "Such as `map`, `filter` or `find`"],
        ["`item`", "The current item"],
        ["`index`", "Its position. You can leave it out"],
        ["`result`", "What the method uses: a new value, or true or false"],
      ],
    },

    { heading: "When to use each method" },
    {
      list: [
        "Use `map` to change every item.",
        "Use `filter` to keep some items.",
        "Use `find` to get one item.",
        "Use `reduce` to get a total or another single value.",
        "Use `forEach` when you only want to do something, such as printing.",
      ],
    },

    { heading: "Examples" },
    "`map` and `filter` return new arrays, so you can chain them one after another.",
    {
      code: `const prices = [3, 10, 25];
const labels = prices
  .filter((p) => p >= 10)
  .map((p) => "$" + p);

console.log(labels);
console.log(prices);`,
      output: `["$10","$25"]\n[3,10,25]`,
    },
    "`some` asks if at least one item passes. `every` asks if all items pass.",
    {
      code: `const ages = [15, 22, 31];
console.log(ages.some((age) => age < 18));
console.log(ages.every((age) => age < 18));
console.log(ages.findIndex((age) => age === 22));`,
      output: "true\nfalse\n1",
    },
    "`sort` compares items as text unless you give it a function. Use `(a, b) => a - b` for numbers.",
    {
      code: `const scores = [10, 1, 5];
console.log([...scores].sort());
console.log([...scores].sort((a, b) => a - b));
console.log([...scores].sort((a, b) => b - a));`,
      output: "[1,10,5]\n[1,5,10]\n[10,5,1]",
    },

    { heading: "Method reference" },
    {
      table: [
        ["Method", "Returns", "Changes the array"],
        ["`forEach`", "Nothing, just runs", "No"],
        ["`map`", "A new array of results", "No"],
        ["`filter`", "A new array of items that pass a test", "No"],
        ["`find`", "The first match, or `undefined`", "No"],
        ["`findIndex`", "The index of the first match, or `-1`", "No"],
        ["`some`", "`true` if any item passes", "No"],
        ["`every`", "`true` if all items pass", "No"],
        ["`reduce`", "One value built from all", "No"],
        ["`flat`", "A new array with inner arrays opened up", "No"],
        ["`sort`", "The same array, now in order", "Yes"],
        ["`toSorted`", "A sorted copy", "No"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting `return` inside `{ }`. `map` then makes an array of `undefined`.",
        "Expecting `forEach` to give back a new array. Use `map` for that.",
        "Calling `reduce` on an empty array without a starting value. This throws a `TypeError`.",
        "Sorting the original by accident. Copy first with `[...list]`.",
      ],
    },
    { note: "In `reduce((total, item) => ..., 0)`, the `0` is the starting value of `total`. Whatever you return becomes `total` for the next item." },
  ],
  code: `const prices = [5, 12, 8, 20];

console.log(prices.map((p) => p * 2));
console.log(prices.filter((p) => p > 8));
console.log(prices.find((p) => p > 8));
console.log(prices.reduce((sum, p) => sum + p, 0));
console.log([...prices].sort((a, b) => a - b));`,
  quiz: [
    ask("Which method keeps only some items?", ["`filter`", "`map`"], 0, "`map` keeps the count the same."),
    ask("What does `reduce` produce?", ["Always an array", "A single accumulated value"], 1, "It can be a number, object or anything."),
    ask("What does `find` return when nothing matches?", ["`[]`", "`undefined`", "`-1`"], 1, "`findIndex` is the one that returns `-1`."),
    ask("Which method changes the original array?", ["`map`", "`filter`", "`sort`"], 2, "`sort` reorders the array itself."),
  ],
};

export default lesson;

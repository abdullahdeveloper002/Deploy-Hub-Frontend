import { ask } from "@/content/ask";

const lesson = {
  id: "array-methods",
  title: "Array methods",
  minutes: 6,
  body: [
    "Array methods take a function and run it for each item.",
    { table: [
        ["Method", "Returns"],
        ["`forEach`", "Nothing, just runs"],
        ["`map`", "A new array of results"],
        ["`filter`", "Items that pass a test"],
        ["`find`", "The first match"],
        ["`reduce`", "One value built from all"],
    ] },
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
  ],
};

export default lesson;

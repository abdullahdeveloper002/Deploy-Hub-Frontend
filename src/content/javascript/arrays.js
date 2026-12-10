import { ask } from "@/content/ask";

const lesson = {
  id: "arrays",
  title: "Arrays",
  minutes: 6,
  body: [
    "An array is an ordered list. Positions start at 0.",
    { table: [
        ["Method", "Does"],
        ["`push` / `pop`", "Add or remove at the end"],
        ["`map`", "Make a new array by changing each item"],
        ["`filter`", "Keep the items that pass a test"],
        ["`reduce`", "Combine everything into one value"],
    ] },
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
  ],
};

export default lesson;

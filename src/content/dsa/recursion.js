import { ask } from "@/content/ask";

const lesson = {
  id: "recursion",
  title: "Recursion",
  minutes: 5,
  body: [
    "A recursive function calls itself on a smaller problem. It needs a base case that stops it.",
    "Without a base case it calls itself until the program runs out of stack space.",
  ],
  code: `function factorial(n) {
  if (n <= 1) return 1; // base case
  return n * factorial(n - 1);
}

// Add up every number, however deeply nested
function deepSum(items) {
  return items.reduce(
    (total, item) => total + (Array.isArray(item) ? deepSum(item) : item),
    0
  );
}

console.log(factorial(5));
console.log(deepSum([1, [2, [3, 4]], 5]));`,
  quiz: [
    ask("What stops recursion?", ["A base case", "A loop", "A comment"], 0, "It returns without calling again."),
    ask("What is `factorial(3)`?", ["`3`", "`6`", "`9`"], 1, "3 × 2 × 1."),
  ],
};

export default lesson;

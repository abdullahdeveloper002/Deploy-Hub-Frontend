import { ask } from "@/content/ask";

const lesson = {
  id: "dynamic-programming",
  title: "Dynamic programming",
  minutes: 6,
  body: [
    "Dynamic programming solves a big problem by saving the answers to smaller ones, so each is worked out once.",
    "Use it when the same smaller problem comes up again and again.",
  ],
  code: `const memo = new Map();

function climb(steps) {
  if (steps <= 1) return 1;
  if (memo.has(steps)) return memo.get(steps);
  const ways = climb(steps - 1) + climb(steps - 2);
  memo.set(steps, ways);
  return ways;
}

console.log("ways to climb 5 steps:", climb(5));
console.log("ways to climb 40 steps:", climb(40));`,
  quiz: [
    ask("What is saving results called here?", ["Memoization", "Sorting"], 0, "The memo holds past answers."),
    ask("When does it help most?", ["Smaller problems repeat", "Every input is different"], 0, "Without repeats there is nothing to reuse."),
  ],
};

export default lesson;

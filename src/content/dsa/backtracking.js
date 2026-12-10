import { ask } from "@/content/ask";

const lesson = {
  id: "backtracking",
  title: "Backtracking",
  minutes: 6,
  body: [
    "Backtracking builds an answer step by step. When a choice cannot lead further, it undoes it and tries another.",
    "It is used for puzzles, permutations and combinations.",
  ],
  code: `function permutations(items, picked = [], out = []) {
  if (picked.length === items.length) {
    out.push(picked.join(""));
    return out;
  }
  for (const item of items) {
    if (picked.includes(item)) continue;
    picked.push(item);
    permutations(items, picked, out);
    picked.pop(); // undo the choice
  }
  return out;
}

console.log(permutations(["A", "B", "C"]));`,
  quiz: [
    ask("What does `picked.pop()` do here?", ["Undoes the last choice", "Ends the program"], 0, "Then another choice can be tried."),
    ask("How many orders do 3 letters have?", ["3", "6"], 1, "3 × 2 × 1."),
  ],
};

export default lesson;

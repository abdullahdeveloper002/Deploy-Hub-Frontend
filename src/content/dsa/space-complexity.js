import { ask } from "@/content/ask";

const lesson = {
  id: "space-complexity",
  title: "Space complexity",
  minutes: 4,
  body: [
    "Space complexity is the extra memory an algorithm needs as the input grows.",
    "A few variables is `O(1)`. A new array as long as the input is `O(n)`.",
    { note: "Often you can trade memory for speed: store results to avoid doing work twice." },
  ],
  code: `// O(1) space: only one extra variable
function sum(list) {
  let total = 0;
  for (const n of list) total += n;
  return total;
}

// O(n) space: builds a new list
const doubled = (list) => list.map((n) => n * 2);

console.log(sum([1, 2, 3]));
console.log(doubled([1, 2, 3]));`,
  quiz: [
    ask("What space does one counter use?", ["`O(1)`", "`O(n)`"], 0, "It does not grow with the input."),
    ask("Copying an array of n items needs...", ["`O(1)`", "`O(n)`"], 1, "The copy is as long as the input."),
  ],
};

export default lesson;

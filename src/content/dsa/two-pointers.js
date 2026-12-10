import { ask } from "@/content/ask";

const lesson = {
  id: "two-pointers",
  title: "Arrays and two pointers",
  minutes: 5,
  body: [
    "Many array problems can be solved with two positions that move towards each other, in one pass instead of nested loops.",
  ],
  code: `// Is there a pair in this SORTED array that adds up to target?
function findPair(numbers, target) {
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    const sum = numbers[left] + numbers[right];
    if (sum === target) return [numbers[left], numbers[right]];
    if (sum < target) left++;
    else right--;
  }
  return null;
}

console.log(findPair([1, 3, 4, 6, 8, 11], 10));
console.log(findPair([1, 2, 3], 100));`,
  quiz: [
    ask("What must be true of this array?", ["It is sorted", "It has even length", "It has no zeros"], 0, "Sorting tells us which pointer to move."),
    ask("What is its Big-O time?", ["`O(n²)`", "`O(n)`", "`O(1)`"], 1, "Each step moves one pointer, at most n steps."),
  ],
};

export default lesson;

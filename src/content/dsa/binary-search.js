import { ask } from "@/content/ask";

const lesson = {
  id: "binary-search",
  title: "Binary search",
  minutes: 5,
  body: [
    "Binary search finds a value in a sorted array by looking in the middle and throwing away half each time.",
    "A million items need at most about 20 looks.",
  ],
  code: `function binarySearch(sorted, target) {
  let low = 0;
  let high = sorted.length - 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    console.log("looking at", sorted[mid]);
    if (sorted[mid] === target) return mid;
    if (sorted[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}

console.log("found at", binarySearch([2, 5, 8, 12, 16, 23, 38], 23));`,
  quiz: [
    ask("What does binary search need?", ["A sorted list", "A linked list", "Unique letters"], 0, "Order tells it which half to drop."),
    ask("What is its time cost?", ["`O(n)`", "`O(log n)`", "`O(1)`"], 1, "The search space halves each step."),
  ],
};

export default lesson;

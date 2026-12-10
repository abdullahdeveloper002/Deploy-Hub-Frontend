import { ask } from "@/content/ask";

const lesson = {
  id: "merge-sort",
  title: "Merge sort",
  minutes: 6,
  body: [
    "Merge sort splits the list in half, sorts each half, then merges the two sorted halves.",
    "It always costs `O(n log n)` and needs `O(n)` extra space.",
  ],
  code: `function mergeSort(list) {
  if (list.length <= 1) return list;
  const mid = Math.floor(list.length / 2);
  const left = mergeSort(list.slice(0, mid));
  const right = mergeSort(list.slice(mid));

  const result = [];
  while (left.length && right.length) {
    result.push(left[0] <= right[0] ? left.shift() : right.shift());
  }
  return [...result, ...left, ...right];
}

console.log(mergeSort([38, 27, 43, 3, 9, 82, 10]));`,
  quiz: [
    ask("What is merge sort's time cost?", ["`O(n log n)`", "`O(n²)`"], 0, "`log n` levels, `n` work on each."),
    ask("What happens after splitting?", ["The sorted halves are merged", "One half is thrown away"], 0, "That is binary search, not sorting."),
  ],
};

export default lesson;

import { ask } from "@/content/ask";

const lesson = {
  id: "sorting",
  title: "Sorting",
  minutes: 7,
  body: [
    "Bubble sort swaps neighbours until nothing moves: simple, but `O(n²)`. Merge sort splits the list, sorts each half and merges them: `O(n log n)`.",
    { note: "In real code use `array.sort((a, b) => a - b)`. Learning how sorting works helps you think about algorithms." },
  ],
  code: `function mergeSort(list) {
  if (list.length <= 1) return list;

  const mid = Math.floor(list.length / 2);
  const left = mergeSort(list.slice(0, mid));
  const right = mergeSort(list.slice(mid));

  const merged = [];
  let i = 0;
  let j = 0;
  while (i < left.length && j < right.length) {
    merged.push(left[i] <= right[j] ? left[i++] : right[j++]);
  }
  return merged.concat(left.slice(i), right.slice(j));
}

console.log(mergeSort([5, 2, 9, 1, 5, 6]));`,
  quiz: [
    ask("Which is faster for large lists?", ["Bubble sort", "Merge sort", "They are equal"], 1, "`O(n log n)` beats `O(n²)`."),
    ask("What does merge sort do first?", ["Splits the list", "Swaps neighbours", "Removes duplicates"], 0, "Then it sorts and merges the halves."),
  ],
};

export default lesson;

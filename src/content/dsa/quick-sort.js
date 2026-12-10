import { ask } from "@/content/ask";

const lesson = {
  id: "quick-sort",
  title: "Quick sort",
  minutes: 6,
  body: [
    "Quick sort picks one item, the pivot, puts smaller items before it and larger ones after it, then sorts both sides.",
    "Usually `O(n log n)`. A bad pivot every time makes it `O(n²)`.",
  ],
  code: `function quickSort(list) {
  if (list.length <= 1) return list;
  const [pivot, ...rest] = list;
  const smaller = rest.filter((n) => n < pivot);
  const larger = rest.filter((n) => n >= pivot);
  return [...quickSort(smaller), pivot, ...quickSort(larger)];
}

console.log(quickSort([33, 10, 55, 71, 10, 3]));`,
  quiz: [
    ask("What is the chosen item called?", ["The pivot", "The root"], 0, "Others are compared with it."),
    ask("What is the worst case?", ["`O(n)`", "`O(n²)`"], 1, "It happens when the pivot is always the smallest or largest."),
  ],
};

export default lesson;

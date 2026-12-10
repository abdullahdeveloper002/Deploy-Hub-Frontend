import { ask } from "@/content/ask";

const lesson = {
  id: "heaps",
  title: "Heaps",
  minutes: 6,
  body: [
    "A heap is a tree kept in an array where each parent is smaller than its children (a min-heap). The smallest item is always first.",
    "Adding and removing cost `O(log n)`. Heaps are used for priority queues.",
    { table: [
        ["Index", "Meaning"],
        ["`i`", "A node"],
        ["`2i + 1`", "Left child"],
        ["`2i + 2`", "Right child"],
    ] },
  ],
  code: `const heap = [];

function push(value) {
  heap.push(value);
  let i = heap.length - 1;
  while (i > 0) {
    const parent = Math.floor((i - 1) / 2);
    if (heap[parent] <= heap[i]) break;
    [heap[parent], heap[i]] = [heap[i], heap[parent]];
    i = parent;
  }
}

[9, 4, 7, 1, 8].forEach(push);
console.log("smallest:", heap[0]);
console.log(heap);`,
  quiz: [
    ask("Where is the smallest item in a min-heap?", ["At index `0`", "At the end"], 0, "Every parent is smaller than its children."),
    ask("What is the cost of adding one item?", ["`O(n)`", "`O(log n)`"], 1, "It only climbs the height of the tree."),
  ],
};

export default lesson;

import { ask } from "@/modules/learn/data/ask";

const dsa = {
  id: "dsa",
  name: "DSA",
  tagline: "Data structures and algorithms",
  description: "Big-O, stacks, queues, linked lists, searching, sorting and trees, written in JavaScript.",
  lessons: [
    {
      id: "big-o",
      title: "Big-O notation",
      minutes: 5,
      body: [
        "Big-O describes how the work grows as the input gets bigger. It ignores small details and keeps the shape of the growth.",
        { table: [["Big-O", "Name", "Example"], ["O(1)", "Constant", "Reading `arr[0]`"], ["O(log n)", "Logarithmic", "Binary search"], ["O(n)", "Linear", "One loop"], ["O(n²)", "Quadratic", "A loop inside a loop"]] },
        { note: "Run the example and compare how fast the two step counts grow." },
      ],
      code: `function steps(n) {
  let one = 0;
  for (let i = 0; i < n; i++) one++;

  let nested = 0;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) nested++;

  console.log(\`n=\${n}  one loop: \${one}  two loops: \${nested}\`);
}

steps(10);
steps(100);
steps(1000);`,
      quiz: [
        ask("What is the Big-O of one loop over n items?", ["O(1)", "O(n)", "O(n²)"], 1, "The work grows in step with n."),
        ask("Which grows the slowest?", ["O(n)", "O(n²)", "O(log n)"], 2, "log n barely grows even for huge inputs."),
      ],
    },
    {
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
        ask("What is its Big-O time?", ["O(n²)", "O(n)", "O(1)"], 1, "Each step moves one pointer, at most n steps."),
      ],
    },
    {
      id: "stacks",
      title: "Stacks",
      minutes: 5,
      body: [
        "A stack is last in, first out, like a pile of plates. You push onto the top and pop from the top.",
        "Stacks power undo buttons, the browser's back button and function calls.",
      ],
      code: `// Are the brackets balanced?
function isBalanced(text) {
  const stack = [];
  const pairs = { ")": "(", "]": "[", "}": "{" };

  for (const char of text) {
    if ("([{".includes(char)) stack.push(char);
    else if (char in pairs && stack.pop() !== pairs[char]) return false;
  }
  return stack.length === 0;
}

console.log(isBalanced("{[()]}"));
console.log(isBalanced("(]"));
console.log(isBalanced("(("));`,
      quiz: [
        ask("What order does a stack use?", ["First in, first out", "Last in, first out", "Sorted"], 1, "The newest item leaves first."),
        ask("Which removes the top item?", ["pop", "push", "shift"], 0, "shift removes from the other end."),
      ],
    },
    {
      id: "queues",
      title: "Queues",
      minutes: 4,
      body: [
        "A queue is first in, first out, like a line at a shop. You add at the back and remove from the front.",
        { note: "`shift()` on a large array is slow because every item moves. Keeping a `head` position avoids that." },
      ],
      code: `class Queue {
  items = [];
  head = 0;

  add(item) { this.items.push(item); }
  next() {
    if (this.head === this.items.length) return undefined;
    return this.items[this.head++];
  }
  get size() { return this.items.length - this.head; }
}

const line = new Queue();
line.add("Ana");
line.add("Ben");
line.add("Cai");

console.log(line.next());
console.log(line.next());
console.log("Still waiting:", line.size);`,
      quiz: [
        ask("Who leaves a queue first?", ["The newest", "The one who waited longest", "A random one"], 1, "First in, first out."),
        ask("Which uses a queue?", ["A printer's job list", "Undo", "Matching brackets"], 0, "Jobs print in the order they arrived."),
      ],
    },
    {
      id: "linked-lists",
      title: "Linked lists",
      minutes: 6,
      body: [
        "A linked list is a chain of nodes. Each node holds a value and a pointer to the next node.",
        "Adding at the front is O(1), but finding the item at position k means walking k nodes.",
      ],
      code: `class LinkedList {
  head = null;

  addFront(value) {
    this.head = { value, next: this.head };
  }

  reverse() {
    let previous = null;
    let node = this.head;
    while (node) {
      const next = node.next;
      node.next = previous;
      previous = node;
      node = next;
    }
    this.head = previous;
  }

  toString() {
    const values = [];
    for (let n = this.head; n; n = n.next) values.push(n.value);
    return values.join(" -> ");
  }
}

const list = new LinkedList();
[3, 2, 1].forEach((v) => list.addFront(v));
console.log(String(list));
list.reverse();
console.log(String(list));`,
      quiz: [
        ask("What does each node hold?", ["A value and a link to the next", "Only a value", "An index"], 0, "The links keep the order."),
        ask("Cost of adding at the front?", ["O(n)", "O(1)", "O(log n)"], 1, "Only one pointer changes."),
      ],
    },
    {
      id: "hash-maps",
      title: "Hash maps",
      minutes: 5,
      body: [
        "A hash map stores key and value pairs and finds a key in O(1) on average. In JavaScript, use `Map`.",
        "A common trick: remember what you have seen so you never need a second loop.",
      ],
      code: `// Which two positions add up to target?
function twoSum(numbers, target) {
  const seen = new Map(); // value -> position

  for (let i = 0; i < numbers.length; i++) {
    const need = target - numbers[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(numbers[i], i);
  }
  return null;
}

console.log(twoSum([2, 7, 11, 15], 9));
console.log(twoSum([3, 2, 4], 6));`,
      quiz: [
        ask("Average cost of looking up a key?", ["O(1)", "O(n)", "O(n²)"], 0, "The key is turned into a position directly."),
        ask("Why does twoSum need only one loop?", ["The array is small", "The map remembers earlier values", "It guesses"], 1, "Each lookup replaces a whole inner loop."),
      ],
    },
    {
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
        ask("What is its time cost?", ["O(n)", "O(log n)", "O(1)"], 1, "The search space halves each step."),
      ],
    },
    {
      id: "sorting",
      title: "Sorting",
      minutes: 7,
      body: [
        "Bubble sort swaps neighbours until nothing moves: simple, but O(n²). Merge sort splits the list, sorts each half and merges them: O(n log n).",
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
        ask("Which is faster for large lists?", ["Bubble sort", "Merge sort", "They are equal"], 1, "O(n log n) beats O(n²)."),
        ask("What does merge sort do first?", ["Splits the list", "Swaps neighbours", "Removes duplicates"], 0, "Then it sorts and merges the halves."),
      ],
    },
    {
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
        ask("What is factorial(3)?", ["3", "6", "9"], 1, "3 × 2 × 1."),
      ],
    },
    {
      id: "trees",
      title: "Binary search trees",
      minutes: 7,
      body: [
        "A tree starts at a root, and each node can have children. In a binary search tree, smaller values go left and larger values go right.",
        "Visiting left, then the node, then right (in-order) gives the values sorted.",
      ],
      code: `function insert(node, value) {
  if (!node) return { value, left: null, right: null };
  if (value < node.value) node.left = insert(node.left, value);
  else node.right = insert(node.right, value);
  return node;
}

function inOrder(node, out = []) {
  if (!node) return out;
  inOrder(node.left, out);
  out.push(node.value);
  inOrder(node.right, out);
  return out;
}

let root = null;
for (const v of [50, 30, 70, 20, 40, 60]) root = insert(root, v);

console.log(inOrder(root));`,
      quiz: [
        ask("Where do smaller values go?", ["Left", "Right", "At the root"], 0, "Larger values go right."),
        ask("In-order traversal gives values in what order?", ["Random", "Sorted", "Reversed"], 1, "Left, node, right."),
      ],
    },
  ],
};

export default dsa;

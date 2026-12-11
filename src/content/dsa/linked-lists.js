import { ask } from "@/content/ask";

const lesson = {
  id: "linked-lists",
  title: "Linked lists",
  minutes: 8,
  body: [
    { definition: "A linked list is a sequence of nodes, where each node holds a value and a link to the node after it." },
    "A linked list is a chain of nodes. Each node holds a value and a pointer to the next node.",
    "Adding at the front is `O(1)`, but finding the item at position `k` means walking `k` nodes.",
    "The first node is called the head. The last node's `next` is `null`, which marks the end. JavaScript has no built-in linked list, so you build one from objects.",

    { heading: "How it works" },
    {
      list: [
        "Keep a variable, `head`, that points to the first node.",
        "To read the list, start at `head` and follow `next` until you reach `null`.",
        "To add at the front, make a new node that points to the old head, then call it the head.",
        "To remove a node, make the node before it point to the node after it.",
        "No other items move. Only links change.",
      ],
    },

    { heading: "Syntax" },
    { syntax: `let head = null;

head = { value, next: head };       // add at the front

for (let node = head; node; node = node.next) {
  // use node.value
}

node.next = node.next.next;         // remove the node after this one` },
    {
      table: [
        ["Part", "What it means"],
        ["`value`", "The data stored in the node"],
        ["`next`", "The following node, or `null` at the end"],
        ["`head`", "The first node. If it is `null`, the list is empty"],
        ["`node = node.next`", "Moves one step along the list"],
      ],
    },

    { heading: "When to use a linked list" },
    {
      list: [
        "You often add or remove at the front.",
        "You already hold the node where a change must happen.",
        "You do not need to jump to an item by its position.",
        "In JavaScript an array is often faster in practice, so use a list when these points really matter.",
      ],
    },

    { heading: "Examples" },
    "Walk the list from the head to collect every value.",
    {
      code: `const head = { value: 10, next: { value: 20, next: { value: 30, next: null } } };
const values = [];

for (let node = head; node; node = node.next) values.push(node.value);

console.log(values);`,
      output: "[10,20,30]",
    },
    "To insert after a node, point the new node forward first, then point the old node at it.",
    {
      code: `const head = { value: "a", next: { value: "c", next: null } };

head.next = { value: "b", next: head.next };

let text = "";
for (let node = head; node; node = node.next) text += node.value;

console.log(text);`,
      output: "abc",
    },
    "A temporary node placed before the head makes removing the first item the same as removing any other.",
    {
      code: `function remove(head, target) {
  const start = { next: head };
  let node = start;

  while (node.next) {
    if (node.next.value === target) {
      node.next = node.next.next;
      break;
    }
    node = node.next;
  }
  return start.next;
}

const list = { value: 1, next: { value: 2, next: null } };
console.log(remove(list, 1));`,
      output: `{"value":2,"next":null}`,
    },

    { heading: "Time and space complexity" },
    {
      table: [
        ["Operation", "Linked list", "Array"],
        ["Read the item at a position", "`O(n)`", "`O(1)`"],
        ["Search for a value", "`O(n)`", "`O(n)`"],
        ["Add or remove at the front", "`O(1)`", "`O(n)`"],
        ["Add at the end", "`O(1)` with a tail link, else `O(n)`", "`O(1)` on average"],
        ["Insert after a node you already hold", "`O(1)`", "`O(n)`"],
      ],
    },
    "A list of `n` nodes takes `O(n)` space. Reversing it, as in the editor, needs only `O(1)` extra space.",

    { heading: "Common mistakes" },
    {
      list: [
        "Overwriting `next` before saving it, which loses the rest of the list.",
        "Forgetting the special case where the node to change is the head.",
        "Reading `node.next` when `node` is `null`, which throws a `TypeError`.",
        "Walking with `head` itself, so the start of the list is lost. Use a separate variable.",
      ],
    },
    { note: "Draw the nodes and arrows on paper before you change any links." },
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
    ask("Cost of adding at the front?", ["`O(n)`", "`O(1)`", "`O(log n)`"], 1, "Only one pointer changes."),
    ask("What is the `next` of the last node?", ["The head", "`null`", "`0`"], 1, "`null` marks the end of the list."),
    ask("Why does `reverse` save `node.next` before changing it?", ["The old link would be lost", "To count the nodes", "To sort the values"], 0, "Without the saved link you cannot reach the rest of the list."),
  ],
};

export default lesson;

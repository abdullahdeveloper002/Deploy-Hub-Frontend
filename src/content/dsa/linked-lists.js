import { ask } from "@/content/ask";

const lesson = {
  id: "linked-lists",
  title: "Linked lists",
  minutes: 6,
  body: [
    "A linked list is a chain of nodes. Each node holds a value and a pointer to the next node.",
    "Adding at the front is `O(1)`, but finding the item at position `k` means walking `k` nodes.",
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
  ],
};

export default lesson;

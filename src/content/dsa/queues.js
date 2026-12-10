import { ask } from "@/content/ask";

const lesson = {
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
};

export default lesson;

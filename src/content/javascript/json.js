import { ask } from "@/content/ask";

const lesson = {
  id: "json",
  title: "JSON",
  minutes: 4,
  body: [
    "JSON is a text format for data. Servers and apps use it to talk to each other.",
    "`JSON.stringify` turns a value into text. `JSON.parse` turns text back into a value.",
    { note: "JSON keys always use double quotes, and functions cannot be stored." },
  ],
  code: `const order = { id: 7, items: ["pen", "pad"], paid: true };
const text = JSON.stringify(order);
console.log(text);

const back = JSON.parse(text);
console.log(back.items[1]);
console.log(JSON.stringify(order, null, 2));`,
  quiz: [
    ask("Which turns text into an object?", ["`JSON.parse`", "`JSON.stringify`"], 0, "`parse` reads, `stringify` writes."),
    ask("Is JSON text or code?", ["Text", "A running program"], 0, "It is only a way to write data."),
  ],
};

export default lesson;

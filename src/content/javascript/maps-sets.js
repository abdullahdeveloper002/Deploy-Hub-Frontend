import { ask } from "@/content/ask";

const lesson = {
  id: "maps-sets",
  title: "Map and Set",
  minutes: 4,
  body: [
    "A `Set` keeps unique values. A `Map` keeps pairs of key and value, and the key can be any type.",
  ],
  code: `const tags = new Set(["js", "css", "js"]);
console.log(tags.size, [...tags]);
console.log(tags.has("css"));

const stock = new Map();
stock.set("apple", 4);
stock.set("pear", 0);
console.log(stock.get("apple"), stock.has("kiwi"));
for (const [fruit, count] of stock) console.log(fruit, count);`,
  quiz: [
    ask("What does a `Set` remove?", ["Duplicates", "Numbers"], 0, "Each value appears once."),
    ask("How do you read from a `Map`?", ["`map.get(key)`", "`map[key]`"], 0, "`Map` has its own methods."),
  ],
};

export default lesson;

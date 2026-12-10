import { ask } from "@/content/ask";

const lesson = {
  id: "this",
  title: "The this keyword",
  minutes: 5,
  body: [
    "Inside a method, `this` means the object the method was called on.",
    "An arrow function has no `this` of its own. It uses the one from the code around it.",
  ],
  code: `const player = {
  name: "Sam",
  score: 3,
  describe() {
    return \`\${this.name} has \${this.score}\`;
  },
  list(items) {
    return items.map((item) => \`\${this.name}: \${item}\`);
  },
};

console.log(player.describe());
console.log(player.list(["key", "map"]));`,
  quiz: [
    ask("In `player.describe()`, what is `this`?", ["`player`", "`describe`"], 0, "It is the object before the dot."),
    ask("Does an arrow function have its own `this`?", ["No", "Yes"], 0, "It borrows the surrounding one."),
  ],
};

export default lesson;

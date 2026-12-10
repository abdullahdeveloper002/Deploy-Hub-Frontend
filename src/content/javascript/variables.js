import { ask } from "@/content/ask";

const lesson = {
  id: "variables",
  title: "Variables",
  minutes: 4,
  body: [
    "A variable is a named box for a value. Use `const` when the name will not be reassigned and `let` when it will.",
    "You may see `var` in old code. Prefer `const` and `let`: they only exist inside the block where you declare them.",
  ],
  code: `const name = "Ada";
let score = 10;

score = score + 5;

console.log(name);
console.log(score);
console.log(\`\${name} has \${score} points\`);`,
  quiz: [
    ask("Which keyword allows reassigning?", ["`const`", "`let`", "`fixed`"], 1, "`const` cannot be reassigned."),
    ask("What are backtick strings good for?", ["Putting values inside text with `${}`", "Making text bold", "Comments"], 0, "They are called template literals."),
  ],
};

export default lesson;

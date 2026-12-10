import { ask } from "@/content/ask";

const lesson = {
  id: "strings",
  title: "Strings",
  minutes: 4,
  body: [
    "A string is text. Put it in quotes, or use backticks to insert values with `${...}`.",
    { list: [
        "`length` number of characters",
        "`toUpperCase()` / `toLowerCase()`",
        "`includes(text)` is it inside?",
        "`slice(start, end)` a part",
        "`split(separator)` into an array",
    ] },
  ],
  code: `const name = "Ada Lovelace";
console.log(name.length);
console.log(name.toUpperCase());
console.log(name.includes("Love"));
console.log(name.slice(0, 3));
console.log(name.split(" "));
console.log(\`Hello, \${name}!\`);`,
  quiz: [
    ask("Which quotes allow `${name}`?", ["Double quotes", "Backticks"], 1, "These are called template literals."),
    ask("What does `\"cat\".slice(1)` give?", ["`\"at\"`", "`\"ca\"`"], 0, "It starts at index 1 and goes to the end."),
  ],
};

export default lesson;

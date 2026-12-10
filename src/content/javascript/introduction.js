import { ask } from "@/content/ask";

const lesson = {
  id: "introduction",
  title: "Introduction to JavaScript",
  minutes: 3,
  body: [
    "JavaScript is the programming language of the web. It reacts to clicks, changes the page and talks to servers.",
    "`console.log()` prints a value. It is the quickest way to see what your code is doing.",
    { note: "Press Run. Lines that start with `//` are comments, which JavaScript ignores." },
  ],
  code: `// Print some messages
console.log("Hello, JavaScript!");
console.log(2 + 3);
console.log("2 + 3");`,
  quiz: [
    ask("What does `console.log()` do?", ["Saves a file", "Prints a value", "Ends the program"], 1, "It writes to the console."),
    ask("How do you write a comment?", ["`// like this`", "`<!-- like this -->`", "`# like this`"], 0, "`//` starts a one-line comment."),
  ],
};

export default lesson;

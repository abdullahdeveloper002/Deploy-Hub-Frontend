import { ask } from "@/content/ask";

const lesson = {
  id: "functions",
  title: "Functions",
  minutes: 5,
  body: [
    "A function is a reusable piece of code. It takes parameters and can `return` a result.",
    "Arrow functions are a shorter way to write them: `(a, b) => a + b`.",
  ],
  code: `function greet(name = "friend") {
  return "Hello, " + name;
}

const add = (a, b) => a + b;

console.log(greet("Sam"));
console.log(greet());
console.log(add(4, 6));`,
  quiz: [
    ask("What does `return` do?", ["Prints a value", "Sends a value back and stops the function", "Restarts the function"], 1, "Code after `return` does not run."),
    ask("What does `(x) => x * 2` return for `4`?", ["`4`", "`6`", "`8`"], 2, "It doubles the input."),
  ],
};

export default lesson;

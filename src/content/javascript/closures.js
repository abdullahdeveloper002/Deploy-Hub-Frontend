import { ask } from "@/content/ask";

const lesson = {
  id: "closures",
  title: "Closures",
  minutes: 5,
  body: [
    "A closure is a function that remembers the variables around it, even after the outer function has finished.",
    "It is a simple way to keep data private.",
  ],
  code: `function createCounter() {
  let count = 0;
  return () => {
    count += 1;
    return count;
  };
}

const a = createCounter();
const b = createCounter();
console.log(a(), a(), a());
console.log(b());`,
  quiz: [
    ask("Why does `a()` keep counting?", ["It remembers its own `count`", "`count` is a global"], 0, "Each closure keeps its variables."),
    ask("Do `a` and `b` share `count`?", ["Yes", "No"], 1, "Each call of `createCounter` makes a new one."),
  ],
};

export default lesson;

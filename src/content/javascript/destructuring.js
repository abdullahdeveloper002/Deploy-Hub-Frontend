import { ask } from "@/content/ask";

const lesson = {
  id: "destructuring",
  title: "Destructuring and spread",
  minutes: 5,
  body: [
    "Destructuring takes values out of arrays and objects into variables.",
    "The spread operator `...` copies items into a new array or object.",
  ],
  code: `const user = { name: "Ada", role: "admin", age: 36 };
const { name, ...rest } = user;
console.log(name, rest);

const [first, second] = ["red", "green"];
console.log(first, second);

const older = { ...user, age: 37 };
console.log(older.age, user.age);
console.log([...[1, 2], 3]);`,
  quiz: [
    ask("What does `{ ...user }` make?", ["A copy of the object", "The same object"], 0, "Changing the copy leaves the original."),
    ask("In `const [a, b] = [1, 2]`, what is `b`?", ["`1`", "`2`"], 1, "Array destructuring goes by position."),
  ],
};

export default lesson;

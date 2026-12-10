import { ask } from "@/content/ask";

const lesson = {
  id: "objects",
  title: "Objects",
  minutes: 5,
  body: [
    "An object groups values under named keys. Read them with a dot, `user.name`, or brackets, `user[\"name\"]`.",
    "Destructuring pulls values out into variables in one line.",
  ],
  code: `const user = {
  name: "Ada",
  skills: ["math", "code"],
  hello() {
    return "Hi, I'm " + this.name;
  },
};

console.log(user.name);
console.log(user.hello());

const { name, skills } = user;
console.log(name, skills.length);
console.log(Object.keys(user));`,
  quiz: [
    ask("How do you read the `name` key of `user`?", ["`user->name`", "`user.name`", "`user:name`"], 1, "Use a dot or brackets."),
    ask("What is a function inside an object called?", ["A method", "A key", "A loop"], 0, "`hello()` above is a method."),
  ],
};

export default lesson;

import { ask } from "@/content/ask";

const lesson = {
  id: "data-types",
  title: "Data types",
  minutes: 4,
  body: [
    "The main types are `string`, `number`, `boolean`, `undefined`, `null` and `object` (arrays are objects too). `typeof` tells you the type.",
    { note: "Use `===` to compare. It checks the value and the type, while `==` converts types and can surprise you." },
  ],
  code: `console.log(typeof "hello");
console.log(typeof 42);
console.log(typeof true);
console.log(typeof undefined);

console.log(5 === "5"); // false: number vs string
console.log(5 == "5");  // true: converted first
console.log("5" + 1);   // "51"
console.log("5" - 1);   // 4`,
  quiz: [
    ask("What is `typeof \"42\"`?", ["`number`", "`string`", "`text`"], 1, "Quotes make it a string."),
    ask("Which comparison is safer?", ["`==`", "`=`", "`===`"], 2, "`===` does not convert types."),
  ],
};

export default lesson;

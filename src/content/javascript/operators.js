import { ask } from "@/content/ask";

const lesson = {
  id: "operators",
  title: "Operators",
  minutes: 4,
  body: [
    "Operators work with values: `+ - * / %` for maths and `**` for powers.",
    "Compare with `===` (same value and type) and `!==`. Combine conditions with `&&` (and), `||` (or) and `!` (not).",
    { note: "Prefer `===` over `==`. `==` converts types and gives surprising results." },
  ],
  code: `console.log(7 % 3);
console.log(2 ** 5);
console.log(5 === "5", 5 == "5");

const age = 20;
const hasTicket = false;
console.log(age >= 18 && hasTicket);
console.log(age >= 18 || hasTicket);`,
  quiz: [
    ask("What is `10 % 3`?", ["`1`", "`3`"], 0, "`%` gives the remainder."),
    ask("Which compares value and type?", ["`==`", "`===`"], 1, "`===` does not convert types."),
  ],
};

export default lesson;

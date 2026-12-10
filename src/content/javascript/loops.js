import { ask } from "@/content/ask";

const lesson = {
  id: "loops",
  title: "Loops",
  minutes: 5,
  body: [
    "A loop repeats code. A `for` loop has a start, a condition and a step. `for...of` walks through a list.",
    { note: "Make sure the condition eventually becomes false. An endless loop is stopped here after a few seconds." },
  ],
  code: `for (let i = 1; i <= 5; i++) {
  console.log("Count", i);
}

const fruits = ["apple", "banana", "mango"];
for (const fruit of fruits) {
  console.log(fruit);
}

let n = 3;
while (n > 0) {
  console.log("n is", n);
  n--;
}`,
  quiz: [
    ask("How many times does `i < 3` run, starting at 0?", ["2", "3", "4"], 1, "For `i` = 0, 1 and 2."),
    ask("Which loop walks through a list's values?", ["`for...of`", "`for...in`", "`do...if`"], 0, "`for...in` walks through keys instead."),
  ],
};

export default lesson;

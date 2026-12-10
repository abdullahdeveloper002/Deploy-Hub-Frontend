import { ask } from "@/content/ask";

const lesson = {
  id: "numbers-math",
  title: "Numbers and Math",
  minutes: 4,
  body: [
    "JavaScript has one number type for whole numbers and decimals. The `Math` object has useful helpers.",
    { note: "`0.1 + 0.2` is not exactly `0.3`. Use `toFixed(2)` to show money." },
  ],
  code: `console.log(0.1 + 0.2);
console.log((0.1 + 0.2).toFixed(2));
console.log(Math.round(4.6), Math.floor(4.6), Math.ceil(4.2));
console.log(Math.max(3, 9, 1), Math.abs(-5), Math.sqrt(16));
console.log(Math.floor(Math.random() * 6) + 1);
console.log(Number("42") + 1, Number("hello"));`,
  quiz: [
    ask("What does `Math.floor(4.9)` return?", ["`4`", "`5`"], 0, "`floor` always rounds down."),
    ask("What is `Number(\"abc\")`?", ["`0`", "`NaN`"], 1, "`NaN` means \"not a number\"."),
  ],
};

export default lesson;

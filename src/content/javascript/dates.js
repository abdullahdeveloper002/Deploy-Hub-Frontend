import { ask } from "@/content/ask";

const lesson = {
  id: "dates",
  title: "Dates",
  minutes: 4,
  body: [
    "A `Date` holds a moment in time. `new Date()` is now.",
    "Months are counted from 0, so January is 0 and December is 11.",
  ],
  code: `const launch = new Date(2026, 0, 15);
console.log(launch.getFullYear(), launch.getMonth(), launch.getDate());
console.log(launch.toDateString());

const later = new Date(2026, 1, 1);
const days = (later - launch) / (1000 * 60 * 60 * 24);
console.log(days, "days between");`,
  quiz: [
    ask("What number is March?", ["`2`", "`3`"], 0, "Counting starts at 0."),
    ask("What does subtracting two dates give?", ["A date", "Milliseconds"], 1, "Divide to get seconds, hours or days."),
  ],
};

export default lesson;

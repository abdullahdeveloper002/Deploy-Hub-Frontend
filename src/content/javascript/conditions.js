import { ask } from "@/content/ask";

const lesson = {
  id: "conditions",
  title: "Conditions",
  minutes: 4,
  body: [
    "`if`, `else if` and `else` run code only when something is true.",
    "For a short either-or, the ternary operator `condition ? a : b` fits on one line.",
    "`&&` means and, `||` means or, `!` means not.",
  ],
  code: `const hour = 14;

if (hour < 12) {
  console.log("Good morning");
} else if (hour < 18) {
  console.log("Good afternoon");
} else {
  console.log("Good evening");
}

const open = hour >= 9 && hour < 17;
console.log(open ? "Open" : "Closed");`,
  quiz: [
    ask("What does `&&` mean?", ["or", "and", "not"], 1, "Both sides must be true."),
    ask("What is `3 > 2 ? \"yes\" : \"no\"`?", ["`\"yes\"`", "`\"no\"`", "`true`"], 0, "The condition is true, so the first value."),
  ],
};

export default lesson;

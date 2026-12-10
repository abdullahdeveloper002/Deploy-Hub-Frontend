import { ask } from "@/content/ask";

const lesson = {
  id: "errors",
  title: "Errors",
  minutes: 4,
  body: [
    "When something goes wrong, JavaScript throws an error. `try` and `catch` let the program carry on.",
    "Use `throw` to report your own problem.",
  ],
  code: `function divide(a, b) {
  if (b === 0) throw new Error("Cannot divide by zero");
  return a / b;
}

try {
  console.log(divide(10, 2));
  console.log(divide(1, 0));
} catch (error) {
  console.log("Caught:", error.message);
} finally {
  console.log("Done");
}`,
  quiz: [
    ask("Which block handles the error?", ["`catch`", "`try`"], 0, "`try` holds the risky code."),
    ask("When does `finally` run?", ["Only after an error", "Always"], 1, "It runs with or without an error."),
  ],
};

export default lesson;

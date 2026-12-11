import { ask } from "@/content/ask";

const lesson = {
  id: "errors",
  title: "Errors",
  minutes: 7,
  body: [
    { definition: "An error is a problem that stops the normal flow of a program. JavaScript describes it with an object that has a `name` and a `message`." },
    "When something goes wrong, JavaScript throws an error. `try` and `catch` let the program carry on.",
    "Use `throw` to report your own problem. An error that nothing catches stops the script that is running.",

    { heading: "Syntax" },
    { syntax: "try {\n  // code that might fail\n} catch (error) {\n  // runs if something was thrown\n} finally {\n  // runs in both cases\n}\n\nthrow new Error(\"message\");" },
    {
      table: [
        ["Part", "What it means"],
        ["`try`", "Holds the risky code"],
        ["`catch (error)`", "Handles the problem. `error` is what was thrown"],
        ["`finally`", "Optional. Runs at the end, error or not"],
        ["`throw`", "Raises an error and jumps to the nearest `catch`"],
        ["`new Error(\"message\")`", "Creates an error object with your text"],
      ],
    },

    { heading: "When to handle errors" },
    {
      list: [
        "When reading data you did not create, such as JSON from a server.",
        "When a network request can fail.",
        "When a function receives a value it cannot work with.",
        "When you can do something useful, such as show a message or try again.",
      ],
    },

    { heading: "Examples" },
    "After an error, the rest of the `try` block is skipped.",
    {
      code: `try {
  console.log("Before");
  missingName();
  console.log("After");
} catch (error) {
  console.log(error.name);
}
console.log("Still running");`,
      output: "Before\nReferenceError\nStill running",
    },
    "Check the input and throw a clear message.",
    {
      code: `function setAge(age) {
  if (age < 0) {
    throw new RangeError("Age cannot be negative");
  }
  return age;
}

try {
  setAge(-5);
} catch (error) {
  console.log(error.name);
  console.log(error.message);
}`,
      output: "RangeError\nAge cannot be negative",
    },
    "Your own error class lets you tell your errors apart from other ones.",
    {
      code: `class FormError extends Error {}

try {
  throw new FormError("Name is missing");
} catch (error) {
  if (error instanceof FormError) {
    console.log("Fix the form:", error.message);
  } else {
    throw error;
  }
}`,
      output: "Fix the form: Name is missing",
    },

    { heading: "Common error types" },
    {
      table: [
        ["Type", "Usual cause"],
        ["`Error`", "A general problem, often your own"],
        ["`SyntaxError`", "Code or JSON that is written wrongly"],
        ["`ReferenceError`", "A name that does not exist or is not ready"],
        ["`TypeError`", "A value of the wrong kind, such as calling a number"],
        ["`RangeError`", "A number outside the allowed range"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Leaving `catch` empty. The problem is hidden and hard to find.",
        "Throwing a plain string. An `Error` object also records where it happened.",
        "Expecting `try` to catch an error from a timer or a promise that you did not `await`.",
        "Trying to catch a syntax mistake, such as a missing bracket, in your own script. The script cannot start, so no `catch` runs.",
      ],
    },
    { note: "Read the error message and the line number first. They usually point close to the real problem." },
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
    ask("Which keyword raises your own error?", ["`raise`", "`catch`", "`throw`"], 2, "`throw` sends the error to the nearest `catch`."),
    ask("In a `try` block, what happens to the lines after an error?", ["They still run", "They are skipped", "They run twice"], 1, "Control jumps straight to `catch`."),
  ],
};

export default lesson;

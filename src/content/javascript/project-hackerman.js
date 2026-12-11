import { ask } from "@/content/ask";

const lesson = {
  id: "project-hackerman",
  title: "Project: Hackerman screen",
  minutes: 12,
  kind: "web",
  body: [
    { definition: "In this project a page pretends to be a movie hacker: lines of text appear one after another, with a pause between them. Nothing is really hacked. It is only an animation." },
    "It is a fun way to practise `async` functions, promises, loops and writing styled HTML into the page.",
    { flow: ["Wait a little", "Add a line", "Repeat", "Show the last line"], caption: "The page types out its story step by step" },

    { heading: "Syntax" },
    "A promise that wraps `setTimeout` gives you a pause you can `await`.",
    { syntax: "const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));\n\nawait wait(800);" },
    {
      table: [
        ["Part", "What it means"],
        ["`new Promise`", "Creates a promise"],
        ["`resolve`", "The function that marks it as finished"],
        ["`setTimeout(resolve, ms)`", "Finish after `ms` milliseconds"],
        ["`await`", "Pause this function until then"],
      ],
    },

    { heading: "Plan" },
    {
      list: [
        "Write the messages in an array.",
        "Write a `wait` function.",
        "In an `async` function, loop over the messages, wait, then add each one to the page.",
        "Style the page like a dark terminal.",
      ],
    },

    { heading: "The logic first" },
    "Short pauses are enough to test that the order is right.",
    {
      code: `const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function run(steps) {
  for (const step of steps) {
    await wait(20);
    console.log(step);
  }
  console.log("Done");
}

run(["Connecting...", "Reading files...", "Cleaning up..."]);`,
      output: "Connecting...\nReading files...\nCleaning up...\nDone",
    },
    "A normal `for...of` loop waits at each `await`. `forEach` would not wait.",

    { heading: "Make it better" },
    {
      list: [
        "Type each message one letter at a time.",
        "Give every pause a random length.",
        "Add a button that clears the screen and starts again.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `await` inside `forEach`. The loop does not wait for it.",
        "Forgetting `await` before `wait`, so every line appears at once.",
        "Using `await` in a function that is not `async`. It is a syntax error.",
      ],
    },
    { note: "Only ever test systems that you own or have written permission to test. Real hacking without permission is against the law." },
  ],
  code: `<style>
  .screen {
    background: #0b130e;
    color: #5dff9b;
    font-family: monospace;
    padding: 12px;
    border-radius: 8px;
    min-height: 140px;
  }
  .screen p { margin: 4px 0; }
</style>

<div class="screen" id="screen"></div>

<script>
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const screen = document.querySelector("#screen");

  const steps = [
    "Starting the pretend hack...",
    "Looking for the secret cookie recipe...",
    "Guessing the password: 1234... no",
    "Asking Muhammad Abdullah politely...",
    "He said yes. Recipe downloaded.",
  ];

  async function hack() {
    for (const step of steps) {
      const line = document.createElement("p");
      line.textContent = "> " + step;
      screen.append(line);
      await wait(900);
    }
    screen.append("Done. Nothing was really hacked.");
  }

  hack();
</script>`,
  quiz: [
    ask("Which pauses an `async` function for one second?", ["`setTimeout(1000)`", "`await wait(1000)`", "`pause(1)`"], 1, "`wait` returns a promise that `await` can wait for."),
    ask("Why not use `forEach` with `await` here?", ["`forEach` does not wait for the callbacks", "`forEach` only works with numbers", "`await` cannot be used with arrays"], 0, "All the lines would start at the same time."),
    ask("Where can `await` be used inside a function?", ["In any function", "Only in loops", "Only in an `async` function"], 2, "It is also allowed at the top level of a module."),
    ask("What does `resolve` do?", ["Deletes the promise", "Marks the promise as finished", "Starts the timer"], 1, "The code after `await` then continues."),
  ],
};

export default lesson;

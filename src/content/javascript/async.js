import { ask } from "@/content/ask";

const lesson = {
  id: "async",
  title: "Async code and promises",
  minutes: 8,
  body: [
    { definition: "Asynchronous code starts a task and lets the rest of the program continue before the task is finished. A promise is an object that stands for the result of such a task." },
    "Some work takes time, such as loading data. JavaScript does not stop and wait; it carries on and comes back later.",
    "A promise stands for a result that will arrive. It starts as pending, then becomes either fulfilled (it worked) or rejected (it failed). `await` pauses an `async` function until the promise is finished.",

    { heading: "Syntax" },
    { syntax: "const promise = new Promise((resolve, reject) => {\n  // later: resolve(value) or reject(error)\n});\n\npromise\n  .then((value) => { })\n  .catch((error) => { })\n  .finally(() => { });" },
    {
      table: [
        ["Part", "What it means"],
        ["`resolve(value)`", "Finishes the promise with a result"],
        ["`reject(error)`", "Finishes the promise with a failure"],
        ["`then`", "Runs when it works, and receives the result"],
        ["`catch`", "Runs when it fails, and receives the error"],
        ["`finally`", "Runs in both cases"],
      ],
    },

    { heading: "When you meet async code" },
    {
      list: [
        "Loading data from a server with `fetch`.",
        "Waiting with a timer.",
        "Reading files or a database in server programs.",
        "Asking the browser for something, such as the user's location.",
      ],
    },

    { heading: "Examples" },
    "A timer's function runs later, even with a delay of 0. The code around it finishes first.",
    {
      code: `console.log("1");
setTimeout(() => console.log("3"), 0);
console.log("2");`,
      output: "1\n2\n3",
    },
    "Each `then` receives what the one before it returned.",
    {
      code: `Promise.resolve(2)
  .then((n) => n * 10)
  .then((n) => console.log(n));

console.log("first");`,
      output: "first\n20",
    },
    "When a promise is rejected, the program jumps to `catch`.",
    {
      code: `const order = new Promise((resolve, reject) => {
  setTimeout(() => reject(new Error("Sold out")), 10);
});

order
  .then(() => console.log("Done"))
  .catch((error) => console.log(error.message))
  .finally(() => console.log("Closed"));`,
      output: "Sold out\nClosed",
    },

    { heading: "Async tools" },
    {
      table: [
        ["Tool", "What it does"],
        ["`setTimeout(fn, ms)`", "Runs `fn` once after at least `ms` milliseconds"],
        ["`setInterval(fn, ms)`", "Runs `fn` again and again"],
        ["`clearTimeout(id)` / `clearInterval(id)`", "Cancels a timer"],
        ["`new Promise(...)`", "Creates a promise"],
        ["`then`, `catch`, `finally`", "React to the result of a promise"],
        ["`async` / `await`", "A simpler way to write code with promises"],
        ["`fetch(url)`", "Requests data and returns a promise"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Expecting the result on the next line. `const data = fetch(url)` gives a promise, not the data.",
        "Forgetting `return` inside `then`, so the next step gets `undefined`.",
        "Having no `catch`, so failures are not handled.",
        "Thinking `fetch` fails on a 404 page. It does not, so check `response.ok`.",
      ],
    },
    { note: "`1000` milliseconds is one second." },
  ],
  code: `const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function makeTea() {
  console.log("Boiling water...");
  await wait(500);
  console.log("Steeping...");
  await wait(500);
  console.log("Tea is ready!");
}

makeTea();
console.log("This prints before the tea is ready.");`,
  quiz: [
    ask("Where can you use `await` like this?", ["Inside an `async` function", "Inside any `if`", "Only in HTML"], 0, "`async` functions can `await` promises."),
    ask("What is a promise?", ["A kind of loop", "A result that arrives later", "A comment"], 1, "It either resolves or rejects."),
    ask("What does `catch` handle on a promise?", ["A success", "A timer", "A rejection"], 2, "`then` handles success, `catch` handles failure."),
    ask("What prints first: a `setTimeout` with `0`, or the line after it?", ["The timer", "The line after it", "It is random"], 1, "The current code always finishes first."),
  ],
};

export default lesson;

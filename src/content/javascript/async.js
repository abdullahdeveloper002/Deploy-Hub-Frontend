import { ask } from "@/content/ask";

const lesson = {
  id: "async",
  title: "Async code and promises",
  minutes: 6,
  body: [
    "Some work takes time, such as loading data. JavaScript does not stop and wait; it carries on and comes back later.",
    "A promise stands for a result that will arrive. `await` pauses an `async` function until it does.",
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
  ],
};

export default lesson;

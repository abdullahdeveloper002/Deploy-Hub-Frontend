import { ask } from "@/content/ask";

const lesson = {
  id: "async-await",
  title: "async and await",
  minutes: 5,
  body: [
    "`await` pauses inside an `async` function until a promise is ready, so the code reads top to bottom.",
    "Use `try` and `catch` for failures, and `Promise.all` to wait for several at once.",
  ],
  code: `const wait = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));

async function main() {
  console.log("Start");
  const user = await wait(500, "Ada");
  console.log("Got", user);

  const both = await Promise.all([wait(300, "A"), wait(300, "B")]);
  console.log(both);
}

main();
console.log("This prints before the waiting ends");`,
  quiz: [
    ask("Where can you use `await` in this lesson?", ["Inside an `async` function", "In any normal function"], 0, "A normal function cannot pause."),
    ask("What does `Promise.all` do?", ["Waits for all of them", "Runs only the first"], 0, "It resolves when every promise has."),
  ],
};

export default lesson;

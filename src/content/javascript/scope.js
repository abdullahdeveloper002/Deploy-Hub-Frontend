import { ask } from "@/content/ask";

const lesson = {
  id: "scope",
  title: "Scope",
  minutes: 4,
  body: [
    "Scope is where a name can be used. `let` and `const` live inside the nearest `{ }` block.",
    "Inner code can see outer names, but outer code cannot see inner ones.",
  ],
  code: `const outer = "visible everywhere here";

function show() {
  const inside = "only inside show";
  if (true) {
    const block = "only inside this block";
    console.log(outer, "|", inside, "|", block);
  }
}
show();

console.log(typeof inside);`,
  quiz: [
    ask("Can outer code read a variable made in a function?", ["Yes", "No"], 1, "The variable stays in the function."),
    ask("Where does a `const` in an `if` block live?", ["In that block", "In the whole file"], 0, "`let` and `const` are block scoped."),
  ],
};

export default lesson;

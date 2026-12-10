import { ask } from "@/content/ask";

const lesson = {
  id: "dom",
  title: "The DOM",
  minutes: 6,
  kind: "web",
  body: [
    "The DOM is the page as JavaScript sees it: a tree of elements you can read and change.",
    { list: [
        "`document.querySelector()` finds an element",
        "`textContent` changes its text",
        "`addEventListener()` reacts to clicks and typing",
    ] },
  ],
  code: `<h2 id="title">You clicked 0 times</h2>
<button id="more">Click me</button>

<script>
  let count = 0;
  const title = document.querySelector("#title");

  document.querySelector("#more").addEventListener("click", () => {
    count++;
    title.textContent = "You clicked " + count + " times";
  });
</script>`,
  quiz: [
    ask("Which finds an element by CSS selector?", ["`document.find()`", "`document.querySelector()`", "`document.select()`"], 1, "It returns the first match."),
    ask("How do you react to a click?", ["`addEventListener(\"click\", fn)`", "`onPress(fn)`", "`click = fn`"], 0, "You pass the function to run."),
  ],
};

export default lesson;

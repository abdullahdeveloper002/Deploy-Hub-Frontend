import { ask } from "@/content/ask";

const lesson = {
  id: "units",
  title: "Units",
  minutes: 4,
  body: [
    "CSS sizes need a unit. Some are fixed, others depend on something else.",
    { table: [
        ["Unit", "Depends on"],
        ["`px`", "Nothing, a fixed dot"],
        ["`rem`", "The page's base font size"],
        ["`em`", "The element's font size"],
        ["`%`", "The parent's size"],
        ["`vw` / `vh`", "The window's width / height"],
    ] },
    { note: "Use `rem` for text, so it grows when someone makes their font bigger." },
  ],
  code: `<style>
  div { background: #e8f1ec; margin-bottom: 8px; }
</style>

<div style="width: 200px">200px wide</div>
<div style="width: 50%">50% of the page</div>
<div style="font-size: 1.5rem">1.5rem text</div>
<div style="width: 30vw">30vw wide</div>`,
  quiz: [
    ask("What does `1rem` equal?", ["The base font size", "1 percent of the window"], 0, "Usually `16px` unless changed."),
    ask("50% width is half of...", ["the screen", "the parent"], 1, "Percentages look at the parent element."),
  ],
};

export default lesson;

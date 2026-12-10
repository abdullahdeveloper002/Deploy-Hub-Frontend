import { ask } from "@/content/ask";

const lesson = {
  id: "display",
  title: "Display",
  minutes: 4,
  body: [
    "`display` decides how a box takes up space.",
    { table: [
        ["Value", "Behaviour"],
        ["`block`", "New line, full width"],
        ["`inline`", "In the text, ignores width"],
        ["`inline-block`", "In the text, accepts width"],
        ["`none`", "Removed from the page"],
        ["`flex` / `grid`", "Lays out its children"],
    ] },
  ],
  code: `<style>
  span { background: #e8f1ec; width: 120px; margin: 4px; }
  .ib { display: inline-block; }
</style>

<span>inline ignores width</span>
<span class="ib">inline-block</span>
<p style="display: none">You cannot see me.</p>`,
  quiz: [
    ask("What does `display: none` do?", ["Removes the element from the layout", "Makes it see-through but keeps its space"], 0, "`visibility: hidden` keeps the space; `display: none` does not."),
    ask("Which accepts a width and stays in the line?", ["`inline`", "`inline-block`"], 1, "It mixes both behaviours."),
  ],
};

export default lesson;

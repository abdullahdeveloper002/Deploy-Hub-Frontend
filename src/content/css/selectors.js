import { ask } from "@/content/ask";

const lesson = {
  id: "selectors",
  title: "Selectors",
  minutes: 5,
  body: [
    "You can pick elements in several ways.",
    { table: [
        ["Selector", "Picks"],
        ["`p`", "Every paragraph"],
        ["`.card`", "Elements with class `card`"],
        ["`#title`", "The element with id `title`"],
        ["`a:hover`", "A link while the mouse is over it"],
    ] },
    "When two rules clash, the more specific one wins: an id beats a class, and a class beats a tag.",
  ],
  code: `<style>
  p { color: gray; }
  .highlight { color: darkorange; }
  #title { color: navy; }
  a:hover { background: gold; }
</style>

<h2 id="title">Picked by id</h2>
<p>Picked by tag.</p>
<p class="highlight">Picked by class.</p>
<a href="#">Hover over me</a>`,
  quiz: [
    ask("How do you select the class `card`?", ["`#card`", "`.card`", "`card`"], 1, "A dot means class; `#` means id."),
    ask("Which wins: `.note` or `p`?", ["`.note`", "`p`", "Neither"], 0, "A class is more specific than a tag."),
  ],
};

export default lesson;

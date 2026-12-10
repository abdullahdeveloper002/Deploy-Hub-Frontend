import { ask } from "@/content/ask";

const lesson = {
  id: "lists",
  title: "Lists",
  minutes: 3,
  body: [
    "Use `<ul>` for a bulleted list and `<ol>` for a numbered one. Each item goes in an `<li>`.",
    "Lists can be nested: put a whole new list inside an `<li>`.",
  ],
  code: `<h3>Shopping</h3>
<ul>
  <li>Milk</li>
  <li>Bread</li>
</ul>

<h3>Morning</h3>
<ol>
  <li>Wake up</li>
  <li>Drink water
    <ul>
      <li>One full glass</li>
    </ul>
  </li>
</ol>`,
  quiz: [
    ask("Which tag makes a numbered list?", ["`<ul>`", "`<li>`", "`<ol>`"], 2, "`ol` means ordered list."),
    ask("What goes around each item?", ["`<li>`", "`<item>`", "`<p>`"], 0, "`li` means list item."),
  ],
};

export default lesson;

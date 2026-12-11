import { ask } from "@/content/ask";

const lesson = {
  id: "lists",
  title: "Lists",
  minutes: 6,
  body: [
    { definition: "A list is a group of related items. HTML has bulleted lists, numbered lists and description lists." },
    "Use `<ul>` (unordered list) for a bulleted list and `<ol>` (ordered list) for a numbered one. Each item goes in an `<li>` (list item).",
    "Lists can be nested: put a whole new list inside an `<li>`. The browser moves it further to the right.",

    { heading: "Syntax" },
    {
      syntax: `<ul>
  <li>First item</li>
  <li>Second item</li>
</ul>`,
    },
    {
      table: [
        ["Part", "What it means"],
        ["`<ul>` or `<ol>`", "Starts the list. Use `<ul>` for bullets and `<ol>` for numbers"],
        ["`<li>`", "One item of the list"],
        ["`</ul>` or `</ol>`", "Ends the list"],
      ],
    },

    { heading: "When to use lists" },
    {
      list: [
        "A bulleted list when the order does not matter, such as ingredients.",
        "A numbered list when the order matters, such as the steps of a recipe.",
        "A description list for names and their meanings, such as a small dictionary.",
        "Menus are often built as a list of links.",
      ],
    },

    { heading: "Examples" },
    "A numbered list. With `start=\"3\"` it counts 3, 4, 5.",
    {
      code: `<ol start="3">
  <li>Add the eggs</li>
  <li>Mix well</li>
  <li>Bake</li>
</ol>`,
    },
    "A nested list. The inner list is inside the first `<li>`, before that item is closed.",
    {
      code: `<ul>
  <li>Fruit
    <ul>
      <li>Apples</li>
      <li>Bananas</li>
    </ul>
  </li>
  <li>Bread</li>
</ul>`,
    },
    { tree: ["ul", ["li", ["ul", "li", "li"]], "li"], caption: "The inner list lives inside the first item." },
    "A description list pairs a term in `<dt>` with its description in `<dd>`. The description is shown indented.",
    {
      code: `<dl>
  <dt>HTML</dt>
  <dd>The structure of a page</dd>
  <dt>CSS</dt>
  <dd>The style of a page</dd>
</dl>`,
    },

    { heading: "List elements and attributes" },
    {
      table: [
        ["Name", "What it does"],
        ["`<ul>`", "A bulleted list"],
        ["`<ol>`", "A numbered list"],
        ["`<li>`", "An item in `<ul>` or `<ol>`"],
        ["`<dl>`", "A description list"],
        ["`<dt>`", "A term"],
        ["`<dd>`", "The description of a term"],
        ["`start`", "On `<ol>`: the first number"],
        ["`reversed`", "On `<ol>`: counts down"],
        ["`type`", "On `<ol>`: `1`, `a`, `A`, `i` or `I` for the numbering style"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Putting text straight inside `<ul>` or `<ol>`. Every item needs its own `<li>`.",
        "Putting a nested list between two `<li>` elements. It belongs inside one of them.",
        "Typing dashes or numbers by hand with `<br>`. Screen readers cannot tell it is a list.",
      ],
    },
    { note: "To remove or change the bullets, use the CSS `list-style` property. Do not give up the list elements." },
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
    ask("Where does a nested list go?", ["Between two `<li>` elements", "After the closing `</ul>`", "Inside an `<li>`"], 2, "The inner list belongs to one item."),
    ask("Which element holds the term in a description list?", ["`<dt>`", "`<dd>`", "`<li>`"], 0, "`<dt>` is the term and `<dd>` is its description."),
  ],
};

export default lesson;

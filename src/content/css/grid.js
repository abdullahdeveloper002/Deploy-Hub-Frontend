import { ask } from "@/content/ask";

const lesson = {
  id: "grid",
  title: "Grid",
  minutes: 8,
  body: [
    { definition: "CSS Grid is a layout method that places the children of a container into rows and columns." },
    "Grid lays items out in rows and columns at the same time. `grid-template-columns` describes the columns.",
    "`repeat(3, 1fr)` makes three equal columns. The `fr` unit means one share of the free space.",

    { heading: "Syntax" },
    { syntax: ".container {\n  display: grid;\n  grid-template-columns: sizes;\n  grid-template-rows: sizes;\n  gap: length;\n}\n\n.item {\n  grid-column: start / end;\n  grid-row: start / end;\n}" },
    { table: [
        ["Part", "What it means"],
        ["`display: grid`", "Turns the element into a grid container"],
        ["`sizes`", "One size for each column or row, with spaces between"],
        ["`gap`", "Space between rows and columns"],
        ["`start / end`", "The grid lines where the item begins and ends. Line 1 is the first"],
    ] },
    "A grid with three columns has four column lines. `grid-column: 1 / 3` covers the first two columns, and `span 2` means two columns wide.",

    { heading: "When to use Grid" },
    { list: [
        "Galleries and lists of cards in equal columns.",
        "A whole page layout with a header, sidebar, content and footer.",
        "Forms where labels and fields must line up.",
        "When you need control of rows and columns together. For one line of items, Flexbox is often simpler.",
    ] },

    { heading: "Examples" },
    "A fixed 200px sidebar next to a content column that takes the rest.",
    { code: ".layout {\n  display: grid;\n  grid-template-columns: 200px 1fr;\n  gap: 16px;\n}" },
    "This fits as many columns of at least 150px as the width allows, with no media query. On a narrow screen there are fewer columns.",
    { code: ".gallery {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  gap: 12px;\n}" },
    "Named areas draw the layout as text. The header stretches over both columns.",
    { code: ".page {\n  display: grid;\n  grid-template-columns: 200px 1fr;\n  grid-template-areas:\n    \"header header\"\n    \"nav    main\";\n}\nheader { grid-area: header; }\nnav    { grid-area: nav; }\nmain   { grid-area: main; }" },

    { heading: "Properties and values" },
    { table: [
        ["Property", "Example value", "What it does"],
        ["`grid-template-columns`", "`1fr 2fr`", "Defines the columns"],
        ["`grid-template-rows`", "`auto 1fr auto`", "Defines the rows"],
        ["`grid-template-areas`", "Text names in quotes", "Names parts of the grid"],
        ["`grid-auto-rows`", "`100px`", "Size of rows added automatically"],
        ["`gap`", "`16px`", "Space between tracks"],
        ["`justify-items`", "`center`", "Places items across their cells"],
        ["`align-items`", "`center`", "Places items up and down in their cells"],
        ["`grid-column`", "`1 / -1`", "Columns an item covers. `-1` is the last line"],
        ["`grid-row`", "`span 2`", "Rows an item covers"],
    ] },
    "In track sizes, `minmax(min, max)` sets a range, `auto` fits the content, and `repeat()` avoids writing the same size many times.",

    { heading: "Common mistakes" },
    { list: [
        "Putting `grid-column` on the container. It belongs on an item.",
        "Counting columns instead of lines. The end line of a third column is 4.",
        "Expecting `1fr` columns to stay equal when one holds very wide content. Use `minmax(0, 1fr)`.",
        "Forgetting the quotes around each row in `grid-template-areas`.",
    ] },
    { note: "In the playground, the first item uses `span 2`, so the first row holds only items 1 and 2." },
  ],
  code: `<style>
  .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    font-family: system-ui, sans-serif;
  }
  .grid div {
    background: darkorange;
    color: white;
    padding: 24px;
    text-align: center;
    border-radius: 8px;
  }
  .wide { grid-column: span 2; }
</style>

<div class="grid">
  <div class="wide">1 (two columns)</div>
  <div>2</div>
  <div>3</div>
  <div>4</div>
  <div>5</div>
</div>`,
  quiz: [
    ask("What does `1fr` mean?", ["One pixel", "One share of free space", "One font size"], 1, "`fr` is short for fraction."),
    ask("When is Grid the better choice?", ["Rows and columns together", "A single line of text", "Changing colours"], 0, "Flexbox handles one direction; Grid handles two."),
    ask("What does `grid-template-columns: 1fr 2fr` make?", ["Three equal columns", "Two columns, the second twice as wide as the first", "One column and two rows"], 1, "The free space is split into three shares: one and two."),
    ask("How many column lines does a three-column grid have?", ["3", "2", "4"], 2, "There is a line before, between and after the columns."),
  ],
};

export default lesson;

import { ask } from "@/content/ask";

const lesson = {
  id: "grid",
  title: "Grid",
  minutes: 6,
  body: [
    "Grid lays items out in rows and columns at the same time. `grid-template-columns` describes the columns.",
    "`repeat(3, 1fr)` makes three equal columns. The `fr` unit means one share of the free space.",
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
  ],
};

export default lesson;

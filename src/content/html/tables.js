import { ask } from "@/content/ask";

const lesson = {
  id: "tables",
  title: "Tables",
  minutes: 4,
  body: [
    "Tables show data in rows and columns. `<tr>` is a row, `<th>` a header cell and `<td>` a data cell.",
    { note: "Use tables for data, not to lay out a page. Layout is a job for CSS." },
  ],
  code: `<style>
  table { border-collapse: collapse; }
  th, td { border: 1px solid #ccc; padding: 6px 12px; }
</style>

<table>
  <tr><th>Language</th><th>Used for</th></tr>
  <tr><td>HTML</td><td>Structure</td></tr>
  <tr><td>CSS</td><td>Style</td></tr>
  <tr><td>JavaScript</td><td>Behaviour</td></tr>
</table>`,
  quiz: [
    ask("Which tag is a table row?", ["`<td>`", "`<tr>`", "`<th>`"], 1, "`tr` means table row."),
    ask("What are tables for?", ["Page layout", "Data in rows and columns", "Images only"], 1, "Use CSS for layout."),
  ],
};

export default lesson;

import { ask } from "@/content/ask";

const lesson = {
  id: "tables",
  title: "Tables",
  minutes: 9,
  body: [
    { definition: "A table shows data in rows and columns." },
    "A `<table>` is built row by row. `<tr>` is a row, `<th>` a header cell and `<td>` a data cell.",
    "Header cells name a column or a row. Browsers show them bold and centred, and screen readers use them to explain each data cell.",

    { heading: "Syntax" },
    {
      syntax: `<table>
  <tr>
    <th>Heading</th>
  </tr>
  <tr>
    <td>Data</td>
  </tr>
</table>`,
    },
    {
      table: [
        ["Part", "What it means"],
        ["`<table>`", "Wraps the whole table"],
        ["`<tr>`", "One row. Cells go inside it"],
        ["`<th>`", "A header cell"],
        ["`<td>`", "A data cell"],
      ],
    },

    { heading: "When to use tables" },
    {
      list: [
        "For information with rows and columns, such as prices, timetables or scores.",
        "To compare several things by the same points.",
        "Not for placing parts of a page side by side. Use CSS for that.",
      ],
    },

    { heading: "Examples" },
    "A small table with a row of headings. Without CSS it has no border lines.",
    {
      code: `<table>
  <tr><th>Name</th><th>Age</th></tr>
  <tr><td>Sara</td><td>20</td></tr>
  <tr><td>Omar</td><td>22</td></tr>
</table>`,
    },
    "`<caption>` gives the table a title. `<thead>` and `<tbody>` group the rows, and `scope` says what a header belongs to.",
    {
      code: `<table>
  <caption>Opening hours</caption>
  <thead>
    <tr><th scope="col">Day</th><th scope="col">Hours</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Monday</th><td>9 to 5</td></tr>
    <tr><th scope="row">Friday</th><td>9 to 1</td></tr>
  </tbody>
</table>`,
    },
    { tree: ["table", "caption", ["thead", "tr"], ["tbody", "tr", "tr"]], caption: "A table with a title, a head and a body." },
    "`colspan=\"2\"` makes one cell as wide as two columns.",
    {
      code: `<table>
  <tr><th colspan="2">Contact</th></tr>
  <tr><td>Phone</td><td>Email</td></tr>
</table>`,
    },

    { heading: "Table elements and attributes" },
    {
      table: [
        ["Name", "What it does"],
        ["`<table>`", "The table"],
        ["`<caption>`", "The title of the table. It comes first inside `<table>`"],
        ["`<thead>`", "The heading rows"],
        ["`<tbody>`", "The main rows"],
        ["`<tfoot>`", "Summary rows, such as totals"],
        ["`<tr>`", "A row"],
        ["`<th>`", "A header cell"],
        ["`<td>`", "A data cell"],
        ["`colspan`", "How many columns a cell covers"],
        ["`rowspan`", "How many rows a cell covers"],
        ["`scope`", "On `<th>`: `col` for a column header, `row` for a row header"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Rows with different numbers of cells. Count a cell with `colspan=\"2\"` as two.",
        "Putting `<td>` straight into `<table>` without a `<tr>`.",
        "Using `<th>` only to make text bold.",
        "Putting `<caption>` inside `<thead>`. It goes straight inside `<table>`, before the other parts.",
        "Forgetting that wide tables can stick out on a phone. Wrap the table in a box that scrolls.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "Make a table of your class timetable with a caption and header cells.",
        "Add a row at the top that spans all the columns with `colspan`.",
        "Then try the cricket scoreboard project in the Projects section.",
      ],
    },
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
    ask("Which element gives a table its title?", ["`<title>`", "`<th>`", "`<caption>`"], 2, "`<caption>` goes first inside `<table>`. `<title>` names the whole page."),
    ask("What does `colspan=\"3\"` do?", ["Makes the cell cover three columns", "Adds three rows", "Makes the border thicker"], 0, "`colspan` is about columns and `rowspan` is about rows."),
  ],
};

export default lesson;

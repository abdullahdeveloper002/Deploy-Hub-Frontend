import { ask } from "@/content/ask";

const lesson = {
  id: "project-scoreboard",
  title: "Project: cricket scoreboard",
  minutes: 12,
  body: [
    { definition: "In this project you show the scores of a cricket match in a table." },
    "Scores are data with rows and columns, so a `<table>` is the right element. One row is one player and one column is one kind of number.",
    { tree: ["table", "caption", ["thead", "tr"], ["tbody", "tr"], ["tfoot", "tr"]], caption: "The parts of the scoreboard table." },

    { heading: "Syntax" },
    {
      syntax: `<table>
  <caption>Match name</caption>
  <thead>...</thead>
  <tbody>...</tbody>
  <tfoot>...</tfoot>
</table>`,
    },
    {
      table: [
        ["Part", "What goes there"],
        ["`<caption>`", "The name of the match or team"],
        ["`<thead>`", "The row of column names"],
        ["`<tbody>`", "One row for each player"],
        ["`<tfoot>`", "Extras and the total"],
      ],
    },

    { heading: "Steps" },
    {
      list: [
        "Write the caption.",
        "Add the headings Player, Runs and Balls.",
        "Add one row for each player.",
        "Add the extras and the total in `<tfoot>`.",
        "Add borders with a little CSS so the cells are easy to read.",
      ],
    },

    { heading: "Examples" },
    "`colspan=\"2\"` lets the total stretch over the Runs and Balls columns.",
    { code: `<tr><th scope="row">Total</th><td colspan="2">102</td></tr>` },

    { heading: "Common mistakes" },
    {
      list: [
        "A row with fewer cells than the others. Count a `colspan=\"2\"` cell as two.",
        "Putting `<caption>` inside `<thead>`. It goes straight inside `<table>`, first.",
        "A total that does not match the rows. HTML does not add numbers for you.",
      ],
    },

    { heading: "Practice" },
    {
      list: [
        "Add two more players and work out the new total.",
        "Add columns for fours and sixes.",
        "Make a second table for the other team.",
      ],
    },
    { note: "Give the name cells `<th scope=\"row\">`. A screen reader can then say whose number it is reading." },
  ],
  code: `<style>
  table { border-collapse: collapse; }
  th, td { border: 1px solid gray; padding: 6px 12px; }
</style>

<table>
  <caption>Green Team innings</caption>
  <thead>
    <tr><th scope="col">Player</th><th scope="col">Runs</th><th scope="col">Balls</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Muhammad Abdullah</th><td>45</td><td>30</td></tr>
    <tr><th scope="row">Sara Khan</th><td>32</td><td>28</td></tr>
    <tr><th scope="row">Omar Ali</th><td>18</td><td>20</td></tr>
  </tbody>
  <tfoot>
    <tr><th scope="row">Extras</th><td colspan="2">7</td></tr>
    <tr><th scope="row">Total</th><td colspan="2">102</td></tr>
  </tfoot>
</table>`,
  quiz: [
    ask("Which element holds the row of column names?", ["`<thead>`", "`<tfoot>`", "`<head>`"], 0, "`<thead>` groups the heading rows of a table."),
    ask("Where does `<caption>` go?", ["Inside `<thead>`", "Straight inside `<table>`, first", "After `</table>`"], 1, "The caption belongs to the whole table."),
    ask("What does `colspan=\"2\"` do?", ["Joins two rows", "Makes a cell cover two columns", "Adds two numbers"], 1, "`colspan` is about columns."),
    ask("Does HTML work out the total for you?", ["Yes", "No"], 1, "HTML only shows what you write. JavaScript can calculate."),
  ],
};

export default lesson;

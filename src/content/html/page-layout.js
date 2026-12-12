import { ask } from "@/content/ask";

const lesson = {
  id: "page-layout",
  title: "Page layout",
  minutes: 8,
  body: [
    { definition: "Page layout is the way the parts of a page are placed, such as a header at the top, a menu, the main content and a footer." },
    "HTML names the parts. CSS places them. Without CSS the parts simply appear one under another, in the order you wrote them.",
    "Two CSS tools do most layout work. Flexbox lines things up in one direction, a row or a column. Grid arranges things in rows and columns together.",

    {
      tree: [
        "body",
        "header",
        "nav",
        [
          "main",
          "article",
          "aside"
        ],
        "footer"
      ],
      caption: "HTML names the parts of the page. CSS, with Flexbox or Grid, decides where each part sits."
    },

    { heading: "Syntax" },
    {
      syntax: `<style>
  .columns { display: flex; flex-wrap: wrap; gap: 16px; }
  main { flex: 3 1 300px; }
  aside { flex: 1 1 160px; }
</style>

<div class="columns">
  <main>...</main>
  <aside>...</aside>
</div>`,
    },
    {
      table: [
        ["Part", "What it means"],
        ["`display: flex`", "Puts the children of the box side by side"],
        ["`flex-wrap: wrap`", "Lets a child move to the next line when space runs out"],
        ["`gap`", "The space between the children"],
        ["`flex: 3 1 300px`", "Start at 300px wide. May grow, taking 3 shares of the free space, and may shrink"],
        ["`flex: 1 1 160px`", "Start at 160px wide and take 1 share of the free space"],
      ],
    },

    { heading: "When to use each tool" },
    {
      list: [
        "Flexbox for a menu, a row of buttons or a main column with a side column.",
        "Grid for a gallery of cards, or any layout with both rows and columns.",
        "No layout CSS at all for a simple page of text. One column already works well.",
      ],
    },

    { heading: "Examples" },
    "A menu in a row. The links sit next to each other and move to a new line on a narrow screen.",
    {
      code: `<nav style="display: flex; flex-wrap: wrap; gap: 16px">
  <a href="#">Home</a>
  <a href="#">Lessons</a>
  <a href="#">Contact</a>
</nav>`,
    },
    "A grid of cards. The browser fits as many columns of at least 150 pixels as it can.",
    {
      code: `<style>
  .cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 12px;
  }
  article { border: 1px solid gray; padding: 12px; }
</style>

<div class="cards">
  <article>Soup</article>
  <article>Salad</article>
  <article>Bread</article>
</div>`,
    },
    "A footer that stays at the bottom even when the page is short. The body is at least as tall as the window, and `main` takes the free space.",
    {
      code: `<style>
  body {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    margin: 0;
  }
  main { flex: 1; }
</style>

<body>
  <header>My site</header>
  <main>Short text.</main>
  <footer>Contact us</footer>
</body>`,
    },

    { heading: "Layout properties" },
    {
      table: [
        ["Property", "What it does"],
        ["`display`", "`flex` or `grid` turns on a layout for the children"],
        ["`flex-direction`", "`row` (the default) or `column`"],
        ["`flex-wrap`", "`wrap` allows more than one line"],
        ["`flex`", "How a child grows, shrinks and how big it starts"],
        ["`grid-template-columns`", "The number and width of the grid columns"],
        ["`gap`", "Space between items"],
        ["`max-width`", "Stops a box from getting too wide"],
        ["`margin: 0 auto`", "Centres a box that has a width or a maximum width"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using a `<table>` to place parts of a page. Tables are for data.",
        "Giving boxes a fixed width such as `900px`. They stick out of small screens.",
        "Forgetting the viewport `<meta>` tag. A phone then shows a tiny copy of the wide page.",
        "Moving things around with CSS only. Keyboard and screen reader users still follow the order of the HTML.",
        "Setting `display: flex` on the item you want to move. Set it on the box around the items.",
      ],
    },
    { note: "Build for a narrow screen first, then let the parts spread out when there is room. `flex-wrap` and `auto-fit` do much of this for you." },
  ],
  code: `<!DOCTYPE html>
<html lang="en">
<head>
<style>
  header, nav, main, aside, footer { padding: 10px; border-radius: 6px; }
  header, footer { background: #14452f; color: white; }
  nav { background: #e8f1ec; margin: 8px 0; }
  .columns { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px; }
  main { flex: 3 1 200px; background: #f2f4f3; }
  aside { flex: 1 1 100px; background: #fdf3d6; }
</style>
</head>
<body>

<header>City Garden Club</header>
<nav><a href="#">Home</a> | <a href="#">Events</a></nav>

<div class="columns">
  <main>We meet every Saturday morning.</main>
  <aside>Next: seed swap</aside>
</div>

<footer>Everyone is welcome.</footer>

</body>
</html>`,
  quiz: [
    ask("Which CSS declaration puts the children of a box side by side?", ["`display: block`", "`position: row`", "`display: flex`"], 2, "A flex box lays its children in a row by default."),
    ask("Which tool is made for rows and columns together?", ["Grid", "`<br>`", "`<span>`"], 0, "Grid controls both directions."),
    ask("What does `flex-wrap: wrap` do?", ["Draws a border around the items", "Lets items move to a new line", "Hides items that do not fit"], 1, "Without it, flex items stay on one line."),
    ask("Why should you not use a table for page layout?", ["Tables are for data", "Tables cannot have borders", "Tables only work on phones"], 0, "A layout table confuses screen readers and is hard to fit on small screens."),
  ],
};

export default lesson;

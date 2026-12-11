import { ask } from "@/content/ask";

const lesson = {
  id: "project-shop",
  title: "Project: online shop home page",
  minutes: 20,
  body: [
    { definition: "This project is the home page of a small online shop that works on phones, tablets and large screens." },
    "You will use what you have learned: selectors, the box model, Flexbox, Grid, hover effects and media queries. Build one step at a time and check the page after each step.",
    { layers: ["body", "main", "product grid", "product card"], caption: "The page is made of boxes inside boxes. The header and footer also sit inside body." },
    { flow: ["Write HTML", "Style for phones", "Header", "Product grid", "Media queries"], caption: "The order of work." },

    { heading: "Step 1: the HTML" },
    "Start with the structure: a header with the shop name and links, a banner, a list of products and a footer. The `meta` line makes phones use their real screen width.",
    { code: "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n\n<header>\n  <strong>Corner Shop</strong>\n  <nav><a href=\"#\">Home</a> <a href=\"#\">Products</a> <a href=\"#\">Contact</a></nav>\n</header>\n\n<main>\n  <section class=\"banner\">...</section>\n  <section class=\"products\">\n    <article class=\"card\">...</article>\n  </section>\n</main>\n\n<footer>Made by Muhammad Abdullah</footer>" },

    { heading: "Step 2: base styles" },
    "Measure every box the same way and remove the default space around the page.",
    { code: "* { box-sizing: border-box; }\n\nbody {\n  margin: 0;\n  font-family: system-ui, sans-serif;\n  line-height: 1.5;\n}" },

    { heading: "Step 3: the header" },
    "Flexbox puts the name on the left and the links on the right. `flex-wrap` lets the links move to a second line on a narrow phone.",
    { code: "header {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 16px;\n  background: #1f3d2e;\n  color: white;\n}\nnav { display: flex; gap: 16px; }\nnav a { color: white; text-decoration: none; }\nnav a:hover { text-decoration: underline; }" },

    { heading: "Step 4: the product grid" },
    "On a phone there is one column, so no `grid-template-columns` is needed yet.",
    { code: ".products {\n  display: grid;\n  gap: 16px;\n  padding: 16px;\n}\n.card {\n  border: 1px solid #ccd5cf;\n  border-radius: 10px;\n  padding: 12px;\n}" },

    { heading: "Step 5: make it responsive" },
    "Add columns as the window gets wider.",
    { code: "@media (min-width: 480px) {\n  .products { grid-template-columns: repeat(2, 1fr); }\n}\n\n@media (min-width: 760px) {\n  .products { grid-template-columns: repeat(3, 1fr); }\n}" },

    { heading: "Check your work" },
    { list: [
        "On a narrow window there is one column and nothing scrolls sideways.",
        "On a wider window there are two columns, then three.",
        "Links and buttons react to the mouse and to the keyboard.",
        "The text is easy to read on every background.",
    ] },

    { heading: "Common mistakes" },
    { list: [
        "Forgetting the viewport `meta` tag, so the phone layout never shows.",
        "Giving cards a fixed width in pixels, which stops them from shrinking.",
        "Writing the media queries above the normal rules, so that the normal rules win.",
        "Using pictures without `max-width: 100%`, so they stick out of their cards.",
    ] },

    { heading: "Practice" },
    { list: [
        "Replace the coloured boxes with real pictures and give each picture `alt` text.",
        "Add a search field and a cart link to the header.",
        "Make a card rise a little on hover with `transform` and `transition`.",
        "Add dark colours with `prefers-color-scheme: dark`.",
    ] },
    { note: "The preview below is narrow, so it shows only one or two columns. Save the code as an `.html` file, open it in your browser and resize the window to see all three." },
  ],
  code: `<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; line-height: 1.5; }

  header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    padding: 12px 16px;
    background: #1f3d2e;
    color: white;
  }
  nav { display: flex; gap: 16px; }
  nav a { color: white; text-decoration: none; }
  nav a:hover { text-decoration: underline; }

  .banner { padding: 24px 16px; background: #e8f1ec; text-align: center; }

  .products { display: grid; gap: 16px; padding: 16px; }
  .card { border: 1px solid #ccd5cf; border-radius: 10px; padding: 12px; }
  .picture { height: 90px; border-radius: 6px; background: #ccd5cf; }
  .card h2 { margin: 8px 0 0; font-size: 1rem; }
  .card button {
    width: 100%;
    padding: 8px;
    border: 0;
    border-radius: 6px;
    background: #2f6b4f;
    color: white;
    cursor: pointer;
  }
  .card button:hover { background: #24553e; }

  footer { padding: 16px; background: #1f3d2e; color: white; text-align: center; }

  @media (min-width: 480px) {
    .products { grid-template-columns: repeat(2, 1fr); }
  }
  @media (min-width: 760px) {
    .products { grid-template-columns: repeat(3, 1fr); }
  }
</style>

<header>
  <strong>Corner Shop</strong>
  <nav><a href="#">Home</a> <a href="#">Products</a> <a href="#">Contact</a></nav>
</header>

<main>
  <section class="banner">
    <h1>New this week</h1>
    <p>Simple things for your desk.</p>
  </section>

  <section class="products">
    <article class="card">
      <div class="picture"></div>
      <h2>Notebook</h2>
      <p>Rs 250</p>
      <button>Add to cart</button>
    </article>
    <article class="card">
      <div class="picture"></div>
      <h2>Pen set</h2>
      <p>Rs 180</p>
      <button>Add to cart</button>
    </article>
    <article class="card">
      <div class="picture"></div>
      <h2>Desk lamp</h2>
      <p>Rs 1,200</p>
      <button>Add to cart</button>
    </article>
  </section>
</main>

<footer>Made by Muhammad Abdullah</footer>`,
  quiz: [
    ask("How many product columns does the page have on a very narrow phone?", ["Three", "One", "Two"], 1, "Columns are added only by the media queries."),
    ask("Which layout method places the shop name and the links in the header?", ["`float`", "Flexbox", "A table"], 1, "`justify-content: space-between` pushes them to both sides."),
    ask("Why is the `meta` viewport line needed?", ["So phones use their real screen width", "So the links are underlined", "So Grid can work"], 0, "Without it, phones show a shrunken wide page."),
    ask("Why write the 760px query after the 480px query?", ["Both match on a wide screen, and the later rule wins", "Queries must be sorted by name", "Otherwise the CSS is invalid"], 0, "The rules have equal strength, so order decides."),
  ],
};

export default lesson;

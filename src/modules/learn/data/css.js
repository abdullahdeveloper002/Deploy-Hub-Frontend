import { ask } from "@/modules/learn/data/ask";

const css = {
  id: "css",
  name: "CSS",
  tagline: "Make pages look good",
  description: "Colours, spacing, text and layout with Flexbox and Grid, on screens of every size.",
  lessons: [
    {
      id: "introduction",
      title: "Introduction to CSS",
      minutes: 4,
      body: [
        "CSS (Cascading Style Sheets) sets how HTML looks. A rule has a selector that picks elements, then properties and values inside curly braces.",
        { note: "In these examples the CSS lives in a `<style>` tag. Real sites usually keep it in a `.css` file." },
      ],
      code: `<style>
  h1 {
    color: darkorange;
    font-family: system-ui, sans-serif;
  }
  p {
    font-size: 18px;
  }
</style>

<h1>Styled heading</h1>
<p>Try changing the colour above.</p>`,
      quiz: [
        ask("What does a selector do?", ["Picks which elements to style", "Saves the file", "Adds new HTML"], 0, "h1 { ... } picks every h1."),
        ask("Which is a CSS declaration?", ["color = red", "color: red;", "<color>red</color>"], 1, "Property, colon, value, semicolon."),
      ],
    },
    {
      id: "selectors",
      title: "Selectors",
      minutes: 5,
      body: [
        "You can pick elements in several ways.",
        { table: [["Selector", "Picks"], ["`p`", "Every paragraph"], ["`.card`", "Elements with class `card`"], ["`#title`", "The element with id `title`"], ["`a:hover`", "A link while the mouse is over it"]] },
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
        ask("How do you select the class card?", ["#card", ".card", "card"], 1, "A dot means class; # means id."),
        ask("Which wins: .note or p?", [".note", "p", "Neither"], 0, "A class is more specific than a tag."),
      ],
    },
    {
      id: "colors-and-text",
      title: "Colours and text",
      minutes: 4,
      body: [
        "Colours can be names (`tomato`), hex codes (`#c2410c`) or functions such as `rgb()` and `hsl()`.",
        "For text, the properties you will use most are `font-size`, `font-weight`, `line-height` and `text-align`.",
        { note: "Size text in `rem` so it follows the reader's own font-size setting. `1rem` is usually 16px." },
      ],
      code: `<style>
  body { font-family: system-ui, sans-serif; line-height: 1.6; }
  h2 { color: #c2410c; font-size: 2rem; text-align: center; }
  p  { color: hsl(25, 10%, 35%); font-weight: 500; }
</style>

<h2>Warm and readable</h2>
<p>Good line spacing makes long text much easier to read.</p>`,
      quiz: [
        ask("Which unit follows the reader's font setting?", ["px", "rem", "cm"], 1, "rem is based on the root font size."),
        ask("Which property changes text colour?", ["text-color", "font-color", "color"], 2, "It is simply color."),
      ],
    },
    {
      id: "box-model",
      title: "The box model",
      minutes: 5,
      body: [
        "Every element is a box made of four layers, from the inside out: content, `padding`, `border` and `margin`.",
        "`padding` is space inside the border. `margin` is space outside it. With `box-sizing: border-box`, the width you set includes padding and border, which is almost always what you want.",
      ],
      code: `<style>
  * { box-sizing: border-box; }
  .box {
    width: 220px;
    padding: 20px;
    border: 4px solid darkorange;
    margin: 30px;
    background: #fff3e6;
    border-radius: 10px;
  }
</style>

<div class="box">I am a box.</div>
<div class="box">So am I.</div>`,
      quiz: [
        ask("Which is space inside the border?", ["margin", "padding", "outline"], 1, "Padding is inside, margin is outside."),
        ask("What does border-box do?", ["Width includes padding and border", "Adds a border", "Removes margin"], 0, "The box stays the width you asked for."),
      ],
    },
    {
      id: "flexbox",
      title: "Flexbox",
      minutes: 6,
      body: [
        "Flexbox lays items out in one direction: a row or a column. Set `display: flex` on the parent.",
        { list: ["`justify-content` places items along the row", "`align-items` places them across it", "`gap` puts space between them", "`flex: 1` lets an item take the free space"] },
      ],
      code: `<style>
  .bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    padding: 12px;
    background: #fff3e6;
    font-family: system-ui, sans-serif;
  }
  button { padding: 8px 14px; }
</style>

<div class="bar">
  <strong>Logo</strong>
  <span>Home · Courses · About</span>
  <button>Sign up</button>
</div>`,
      quiz: [
        ask("What goes on the parent to use Flexbox?", ["display: flex", "flex: parent", "position: flex"], 0, "The parent becomes a flex container."),
        ask("Which property adds space between items?", ["spacing", "gap", "between"], 1, "gap works in Flexbox and Grid."),
      ],
    },
    {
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
        ask("What does 1fr mean?", ["One pixel", "One share of free space", "One font size"], 1, "fr is short for fraction."),
        ask("When is Grid the better choice?", ["Rows and columns together", "A single line of text", "Changing colours"], 0, "Flexbox handles one direction; Grid handles two."),
      ],
    },
    {
      id: "responsive",
      title: "Responsive design",
      minutes: 5,
      body: [
        "A responsive page works on phones and large screens. A media query applies rules only when the screen matches a condition.",
        "A common approach is mobile first: write the phone layout, then add rules for wider screens with `min-width`.",
        { note: "Change `480px` below to see when the layout switches." },
      ],
      code: `<style>
  .cards {
    display: grid;
    gap: 10px;
    font-family: system-ui, sans-serif;
  }
  .cards div { background: #fff3e6; padding: 20px; border-radius: 8px; }

  @media (min-width: 480px) {
    .cards { grid-template-columns: 1fr 1fr 1fr; }
  }
</style>

<div class="cards">
  <div>One</div>
  <div>Two</div>
  <div>Three</div>
</div>`,
      quiz: [
        ask("What does a media query do?", ["Plays video", "Applies rules for matching screens", "Loads images"], 1, "For example, only on screens wider than 480px."),
        ask("What is mobile first?", ["Writing the phone layout first", "Only supporting phones", "Using an app"], 0, "Then add rules for bigger screens."),
      ],
    },
  ],
};

export default css;

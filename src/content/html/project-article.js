import { ask } from "@/content/ask";

const lesson = {
  id: "project-article",
  title: "Project: encyclopedia article",
  minutes: 15,
  body: [
    { definition: "In this project you build one article page, like a page in an online encyclopedia." },
    "An article uses many things you know: headings, paragraphs, links, a list, a picture and a table. Plan the parts first, then write them.",
    { tree: ["article", "h1", "p", ["section", "h2", "p"]], caption: "A title, an introduction, then one section for each topic." },

    { heading: "Syntax" },
    "A contents list links to the sections. Each link starts with `#` and matches an `id`.",
    {
      syntax: `<a href="#home">Home of the bees</a>

<section id="home">
  <h2>Home of the bees</h2>
</section>`,
    },

    { heading: "Steps" },
    {
      list: [
        "Pick a topic you know well.",
        "Write one `<h1>` and a short introduction.",
        "Add a contents list that links to each section.",
        "Write two or three `<section>` parts, each with an `<h2>`.",
        "Add a picture inside `<figure>` with a `<figcaption>`.",
        "Add a small table of facts and a link to where you learned them.",
      ],
    },

    { heading: "Examples" },
    "A small table of facts with a caption.",
    {
      code: `<table>
  <caption>Quick facts</caption>
  <tr><th scope="row">Animal group</th><td>Insect</td></tr>
  <tr><th scope="row">Legs</th><td>6</td></tr>
  <tr><th scope="row">Wings</th><td>4</td></tr>
</table>`,
    },

    { heading: "Tags to use" },
    {
      table: [
        ["Part of the article", "Tag"],
        ["The whole article", "`<article>`"],
        ["One topic", "`<section>` with `<h2>`"],
        ["Contents links", "`<nav>` with a list"],
        ["Picture and caption", "`<figure>`, `<figcaption>`"],
        ["Facts", "`<table>`"],
        ["Small numbers for sources", "`<sup>`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Two sections with the same `id`. A contents link then goes to the first one only.",
        "Copying text from another website. Write it in your own words and link to your source.",
        "Choosing heading levels by size instead of order.",
      ],
    },

    { heading: "Practice" },
    {
      list: [
        "Change the article below to your own topic.",
        "Add one more section and put its link in the contents list.",
        "Add a picture that you are allowed to use, with `alt` text.",
      ],
    },
    { note: "Read only your headings from top to bottom. They should tell the story of the page." },
  ],
  code: `<article>
  <h1>Honey bee</h1>
  <p>A <b>honey bee</b> is a flying insect that makes honey.</p>

  <nav>
    <ul>
      <li><a href="#home">Home of the bees</a></li>
      <li><a href="#food">Food</a></li>
    </ul>
  </nav>

  <section id="home">
    <h2>Home of the bees</h2>
    <p>Bees live together in a colony with one queen and many workers.</p>
  </section>

  <section id="food">
    <h2>Food</h2>
    <p>Workers collect nectar and pollen from flowers.</p>
  </section>

  <table border="1">
    <caption>Quick facts</caption>
    <tr><th scope="row">Legs</th><td>6</td></tr>
    <tr><th scope="row">Wings</th><td>4</td></tr>
  </table>
</article>`,
  quiz: [
    ask("Which element fits a complete article?", ["`<article>`", "`<span>`", "`<br>`"], 0, "An `<article>` makes sense on its own."),
    ask("Which link jumps to `<section id=\"food\">`?", ["`<a href=\"food\">`", "`<a href=\"#food\">`", "`<a id=\"food\">`"], 1, "`#` means a place on this page."),
    ask("How many `<h1>` headings should this article have?", ["One", "One in every section"], 0, "The `<h1>` is the title. Sections use `<h2>`."),
    ask("Which element holds the title of a table?", ["`<title>`", "`<caption>`", "`<figcaption>`"], 1, "`<caption>` is the first thing inside `<table>`."),
  ],
};

export default lesson;

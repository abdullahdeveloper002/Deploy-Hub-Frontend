import { ask } from "@/content/ask";

const lesson = {
  id: "semantic",
  title: "Semantic layout",
  minutes: 9,
  body: [
    { definition: "A semantic element is a tag whose name says what its content is for, such as `<nav>` for navigation." },
    "Semantic tags say what a part of the page is for. They help search engines and screen readers, make your code easier to read and give visitors a better page.",
    "A `<div>` can hold the same content, but it says nothing about it. Most semantic tags look just like a `<div>` until you add CSS.",

    { heading: "Syntax" },
    {
      syntax: `<header>...</header>
<nav>...</nav>
<main>
  <article>...</article>
  <aside>...</aside>
</main>
<footer>...</footer>`,
    },
    {
      table: [
        ["Part", "What goes there"],
        ["`<header>`", "A title, logo or introduction"],
        ["`<nav>`", "The main links of the site"],
        ["`<main>`", "The content this page is about"],
        ["`<article>`", "One complete piece of content"],
        ["`<aside>`", "Extra information beside the main content"],
        ["`<footer>`", "Contact details, copyright and similar"],
      ],
    },

    "A common plan is `<header>`, `<main>` and `<footer>`. The menu in `<nav>` often sits inside the header. Inside `<main>` go sections, articles and asides.",
    { tree: ["body", ["header", "nav"], ["main", ["section", "article"], "aside"], "footer"], caption: "A common plan for a page." },

    { heading: "When to use semantic tags" },
    {
      list: [
        "For the large parts of every page: top, menu, main content and bottom.",
        "For things that make sense on their own, such as a news story or a product card.",
        "Use `<div>` only when no semantic tag describes the content.",
      ],
    },

    { heading: "Examples" },
    "A page with a top, one main part and a bottom. Screen reader users can jump straight to the main part.",
    {
      code: `<header><h1>City Library</h1></header>
<main>
  <p>We are open every day except Sunday.</p>
</main>
<footer><p>12 Park Road</p></footer>`,
    },
    "An `<article>` stands on its own. Inside it, a `<section>` groups one topic under a heading.",
    {
      code: `<article>
  <h2>Growing tomatoes</h2>
  <section>
    <h3>Planting</h3>
    <p>Plant them in a sunny place.</p>
  </section>
</article>`,
    },
    "`<figure>` keeps a picture together with its `<figcaption>`.",
    {
      code: `<figure>
  <img src="tomatoes.jpg" alt="Ripe tomatoes on a plant">
  <figcaption>Tomatoes in August</figcaption>
</figure>`,
    },

    "A whole page built from the common plan. An `<aside>` holds things beside the main subject, such as tips or adverts.",
    {
      code: `<header>
  <nav><a href="/">Home</a> <a href="/books">Books</a></nav>
</header>
<main>
  <section>
    <h1>New books</h1>
    <article>
      <h2>A guide to birds</h2>
      <p>It arrived this week.</p>
    </article>
  </section>
  <aside>Members borrow for free.</aside>
</main>
<footer>City Library</footer>`,
    },
    "A page can work without these tags, but with them it is easier to read and to understand.",

    { heading: "Semantic elements" },
    {
      table: [
        ["Element", "Meaning"],
        ["`<header>`", "The top of a page or section"],
        ["`<nav>`", "Navigation links"],
        ["`<main>`", "The main content"],
        ["`<section>`", "A part of a page about one topic, usually with a heading"],
        ["`<article>`", "Content that makes sense by itself"],
        ["`<aside>`", "Related extra content"],
        ["`<footer>`", "The bottom of a page or section"],
        ["`<figure>`", "A picture, chart or code sample"],
        ["`<figcaption>`", "The caption of a `<figure>`"],
        ["`<time>`", "A date or a time"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Showing more than one `<main>` on a page.",
        "Confusing `<header>` with `<head>`. `<header>` is visible content, `<head>` is information about the page.",
        "Using `<section>` only as a box for styling. Use `<div>` for that.",
        "Wrapping every small group of links in `<nav>`. Keep it for important navigation.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "Build a page with a `<header>` that holds a `<nav>`, a `<main>` with a section, an article and an aside, and a `<footer>`.",
        "Replace every `<div>` in one of your old pages with a semantic tag, where one fits.",
      ],
    },
    { note: "Ask what the content is. If a tag name answers that question, use it." },
  ],
  code: `<header>
  <h1>My blog</h1>
  <nav><a href="#">Home</a> | <a href="#">About</a></nav>
</header>

<main>
  <article>
    <h2>First post</h2>
    <p>Semantic tags make pages clearer.</p>
  </article>
</main>

<footer><small>Written by me</small></footer>`,
  quiz: [
    ask("Which tag holds the main content?", ["`<div>`", "`<main>`", "`<section>`"], 1, "A page has one `<main>`."),
    ask("Why use semantic tags?", ["They load faster", "They describe what each part is", "They add colour"], 1, "Meaning helps people, tools and you."),
    ask("Which element fits a blog post that makes sense on its own?", ["`<aside>`", "`<nav>`", "`<article>`"], 2, "An `<article>` is a complete piece of content."),
    ask("Which element holds the caption of a figure?", ["`<figcaption>`", "`<caption>`", "`<footer>`"], 0, "`<figcaption>` goes inside `<figure>`. `<caption>` is for tables."),
  ],
};

export default lesson;

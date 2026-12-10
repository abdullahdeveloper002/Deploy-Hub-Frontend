import { ask } from "@/content/ask";

const lesson = {
  id: "semantic",
  title: "Semantic layout",
  minutes: 4,
  body: [
    "Semantic tags say what a part of the page is for. They help search engines and screen readers, and make your code easier to read.",
    { table: [
        ["Tag", "Meaning"],
        ["`<header>`", "The top of a page or section"],
        ["`<nav>`", "Navigation links"],
        ["`<main>`", "The main content"],
        ["`<footer>`", "The bottom of a page or section"],
    ] },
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
  ],
};

export default lesson;

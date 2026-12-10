import { ask } from "@/modules/learn/data/ask";

// Lesson text: a string is a paragraph (words in `backticks` show as code);
// { list: [...] }, { note: "..." } and { table: [head, ...rows] } do what they say.
const html = {
  id: "html",
  name: "HTML",
  tagline: "The structure of every web page",
  description: "Learn the tags that make up a page: text, links, images, lists, tables and forms.",
  lessons: [
    {
      id: "introduction",
      title: "Introduction to HTML",
      minutes: 4,
      body: [
        "HTML (HyperText Markup Language) describes what is on a web page. It uses tags such as `<p>` for a paragraph. Most tags come in pairs: an opening tag, the content, and a closing tag.",
        { list: ["`<!DOCTYPE html>` tells the browser this is modern HTML", "`<head>` holds information about the page, like its title", "`<body>` holds everything you see"] },
        { note: "Change the text inside the `<h1>` and press Run to see your page update." },
      ],
      code: `<!DOCTYPE html>
<html>
  <head>
    <title>My first page</title>
  </head>
  <body>
    <h1>Hello, world!</h1>
    <p>This is my first web page.</p>
  </body>
</html>`,
      quiz: [
        ask("What does HTML describe?", ["The structure of a page", "The database", "The server"], 0, "HTML is about what is on the page and how it is organised."),
        ask("Where does the visible content go?", ["In <head>", "In <body>", "In <title>"], 1, "Everything inside <body> is shown on the page."),
      ],
    },
    {
      id: "text",
      title: "Headings and text",
      minutes: 4,
      body: [
        "Headings run from `<h1>` (the most important) to `<h6>`. Use one `<h1>` per page, then `<h2>` for sections inside it.",
        "`<strong>` marks important text and `<em>` marks emphasised text. `<br>` starts a new line and has no closing tag.",
      ],
      code: `<h1>The main title</h1>
<h2>A section</h2>
<p>Some <strong>important</strong> and some <em>emphasised</em> words.</p>
<h2>Another section</h2>
<p>First line<br>Second line</p>`,
      quiz: [
        ask("Which heading is the most important?", ["<h6>", "<h1>", "<head>"], 1, "<h1> is the top-level heading. <head> is not a heading at all."),
        ask("Which tag marks important text?", ["<strong>", "<big>", "<br>"], 0, "<strong> says the words matter, and browsers show them bold."),
      ],
    },
    {
      id: "links-and-images",
      title: "Links and images",
      minutes: 5,
      body: [
        "A link is an `<a>` tag, and its `href` attribute says where it goes. An image is an `<img>` tag with a `src` attribute.",
        "Always give an image an `alt` text. It is read aloud by screen readers and shown if the image fails to load.",
        { note: "Attributes sit inside the opening tag, written as `name=\"value\"`." },
      ],
      code: `<p>
  <a href="https://developer.mozilla.org" target="_blank">Read the MDN docs</a>
</p>

<img
  src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='90'><rect width='160' height='90' fill='orange'/></svg>"
  alt="An orange rectangle"
>`,
      quiz: [
        ask("Which attribute holds a link's address?", ["src", "href", "alt"], 1, "href is for links; src is for images and scripts."),
        ask("Why add alt text to an image?", ["It makes the image bigger", "It describes the image to people who can't see it", "It is the file name"], 1, "Screen readers read the alt text aloud."),
      ],
    },
    {
      id: "lists",
      title: "Lists",
      minutes: 3,
      body: [
        "Use `<ul>` for a bulleted list and `<ol>` for a numbered one. Each item goes in an `<li>`.",
        "Lists can be nested: put a whole new list inside an `<li>`.",
      ],
      code: `<h3>Shopping</h3>
<ul>
  <li>Milk</li>
  <li>Bread</li>
</ul>

<h3>Morning</h3>
<ol>
  <li>Wake up</li>
  <li>Drink water
    <ul>
      <li>One full glass</li>
    </ul>
  </li>
</ol>`,
      quiz: [
        ask("Which tag makes a numbered list?", ["<ul>", "<li>", "<ol>"], 2, "ol means ordered list."),
        ask("What goes around each item?", ["<li>", "<item>", "<p>"], 0, "li means list item."),
      ],
    },
    {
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
        ask("Which tag is a table row?", ["<td>", "<tr>", "<th>"], 1, "tr means table row."),
        ask("What are tables for?", ["Page layout", "Data in rows and columns", "Images only"], 1, "Use CSS for layout."),
      ],
    },
    {
      id: "forms",
      title: "Forms",
      minutes: 6,
      body: [
        "Forms collect information. An `<input>` is a field, and its `type` changes how it behaves: `text`, `email`, `password`, `number` and more.",
        "Give every field a `<label>`. Matching the label's `for` with the input's `id` lets people click the label to focus the field.",
      ],
      code: `<form onsubmit="event.preventDefault(); alert('Thanks!')">
  <p>
    <label for="name">Name</label><br>
    <input id="name" required>
  </p>
  <p>
    <label for="email">Email</label><br>
    <input id="email" type="email" required>
  </p>
  <button>Send</button>
</form>
<p>Press Send with the fields empty and see what happens.</p>`,
      quiz: [
        ask("What connects a label to its input?", ["The same class", "for on the label, id on the input", "The order they appear in"], 1, "for and id must hold the same value."),
        ask("Which type checks for an email address?", ["type=\"email\"", "type=\"text\"", "type=\"mail\""], 0, "The browser checks the shape of the address for you."),
      ],
    },
    {
      id: "semantic",
      title: "Semantic layout",
      minutes: 4,
      body: [
        "Semantic tags say what a part of the page is for. They help search engines and screen readers, and make your code easier to read.",
        { table: [["Tag", "Meaning"], ["`<header>`", "The top of a page or section"], ["`<nav>`", "Navigation links"], ["`<main>`", "The main content"], ["`<footer>`", "The bottom of a page or section"]] },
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
        ask("Which tag holds the main content?", ["<div>", "<main>", "<section>"], 1, "A page has one <main>."),
        ask("Why use semantic tags?", ["They load faster", "They describe what each part is", "They add colour"], 1, "Meaning helps people, tools and you."),
      ],
    },
  ],
};

export default html;

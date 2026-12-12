import { ask } from "@/content/ask";

const lesson = {
  id: "head",
  title: "The head element",
  minutes: 7,
  body: [
    { definition: "The `<head>` element holds information about the page, such as its title, its language settings and the files it needs." },
    "Visitors do not see the head as page content. The browser, search engines and other tools read it.",
    "The head goes inside `<html>`, before `<body>`.",

    {
      tree: [
        "html",
        [
          "head",
          "title",
          "meta",
          "link",
          "script"
        ],
        [
          "body",
          "h1",
          "p"
        ]
      ],
      caption: "The head holds information for the browser. The body holds what visitors see."
    },

    { heading: "Syntax" },
    {
      syntax: `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Page name</title>
</head>`,
    },
    {
      table: [
        ["Part", "What it means"],
        ["`<head>`", "Wraps the information about the page"],
        ["`<meta charset=\"utf-8\">`", "How the letters in the file are stored. Put it first"],
        ["`<meta name=\"viewport\">`", "Fits the page to the screen of a phone"],
        ["`<title>`", "The name of the page"],
      ],
    },

    { heading: "When to use the head" },
    {
      list: [
        "Every page needs a head with at least a character set and a title.",
        "To connect a style sheet or a script.",
        "To give search engines and link previews a short description.",
      ],
    },

    { heading: "Examples" },
    "A title and a description. The title appears on the browser tab, in bookmarks and usually in search results.",
    {
      code: `<head>
  <meta charset="utf-8">
  <title>Bread recipes</title>
  <meta name="description" content="Simple bread recipes for beginners.">
</head>`,
    },
    "The author of a page is named with another `<meta>` tag. The SEO lesson shows more of these.",
    { code: `<meta name="author" content="Muhammad Abdullah">` },
    "`<link>` connects a style sheet and a small icon for the tab.",
    {
      code: `<link rel="stylesheet" href="style.css">
<link rel="icon" href="icon.png">`,
    },
    "A script file with `defer` runs after the browser has read the whole page, so it can find every element.",
    { code: `<script src="app.js" defer></script>` },

    { heading: "Elements used in the head" },
    {
      table: [
        ["Tag", "Purpose"],
        ["`<title>`", "Name shown on the browser tab"],
        ["`<meta charset=\"utf-8\">`", "Letters and symbols display correctly"],
        ["`<meta name=\"viewport\">`", "Correct size on phones"],
        ["`<meta name=\"description\">`", "Summary that search engines may show"],
        ["`<meta name=\"author\">`", "Who wrote the page"],
        ["`<link>`", "Connects a stylesheet or icon"],
        ["`<style>`", "CSS written inside the page"],
        ["`<script>`", "Adds JavaScript"],
        ["`<base>`", "The starting address for relative links"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Mixing up `<head>` with `<header>` or a heading such as `<h1>`.",
        "Putting visible text in the head. It belongs in the body.",
        "Giving every page the same title. Each title should say what that page is.",
        "Loading a script in the head without `defer` when it needs elements from the body. They do not exist yet.",
      ],
    },
    { note: "Write short, clear titles. Put the most important words first, because long titles are cut off." },
  ],
  code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>My page</title>
    <meta name="description" content="A short summary">
  </head>
  <body>
    <p>The head is not shown here.</p>
  </body>
</html>`,
  quiz: [
    ask("Where does the tab name come from?", ["`<title>`", "`<h1>`"], 0, "The `title` element names the tab."),
    ask("What does `charset utf-8` help with?", ["Showing letters and symbols correctly", "Loading images"], 0, "UTF-8 covers nearly every language."),
    ask("What does `defer` do on a script file?", ["Stops it from running", "Runs it after the page has been read", "Runs it before everything else"], 1, "The script then finds all the elements."),
    ask("Which element connects a CSS file?", ["`<style>`", "`<script>`", "`<link>`"], 2, "`<link rel=\"stylesheet\">` points to the file. `<style>` holds CSS inside the page."),
  ],
};

export default lesson;

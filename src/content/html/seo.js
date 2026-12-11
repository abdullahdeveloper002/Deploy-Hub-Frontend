import { ask } from "@/content/ask";

const lesson = {
  id: "seo",
  title: "SEO with HTML",
  minutes: 9,
  body: [
    { definition: "SEO (search engine optimisation) means helping search engines understand your page, so the right people can find it." },
    "Search engines use programs called crawlers. A crawler follows links, reads pages and saves what it finds in a large list called an index. A search looks through that index.",
    { flow: ["Crawler finds a page", "Reads its HTML", "Adds it to the index", "Shows it in results"], caption: "How a page gets into search results." },

    { heading: "Two kinds of SEO" },
    {
      table: [
        ["Kind", "What it covers", "Who does it"],
        ["On-page", "Your own pages: titles, text, tags and speed", "You, in your files"],
        ["Off-page", "The rest of the web, such as other sites linking to yours", "Mostly other people"],
      ],
    },
    "This lesson is about the HTML part of on-page SEO. Useful, well-written content matters most, and no tag can replace it.",

    { heading: "Syntax" },
    "Much of the work happens in the head of each page.",
    {
      syntax: `<head>
  <title>Page title</title>
  <meta name="description" content="One or two sentences about the page">
  <meta name="author" content="Your name">
  <link rel="icon" href="favicon.png">
</head>`,
    },
    {
      table: [
        ["Part", "What it means"],
        ["`<title>`", "The headline search engines usually show"],
        ["`description`", "A short summary that may appear under the headline"],
        ["`author`", "Who wrote the page"],
        ["`icon`", "The favicon, which may appear next to your result"],
      ],
    },

    { heading: "What you can do in HTML" },
    {
      table: [
        ["Technique", "How to do it"],
        ["Clear title", "Short, to the point and different on every page"],
        ["Meta description", "Say what the visitor will find on this page"],
        ["Readable address", "Use a name such as `/easy-brown-bread`, not `/page?id=84`. This last part is called the slug"],
        ["Good structure", "One `<h1>`, then headings in order, with `<main>` and `<article>`"],
        ["Image `alt` text", "Describe what each picture shows"],
        ["Favicon", "Give the site its own small icon"],
        ["Small images", "Resize and compress them so the page loads fast"],
        ["Tidy files", "Remove HTML, CSS and JavaScript you do not use, and minify the rest"],
      ],
    },
    "To minify a file means to remove the extra spaces, new lines and comments, so the file is smaller. Tools do this for you.",

    { heading: "Examples" },
    "A head for a recipe page. The title and description say exactly what the page offers.",
    {
      code: `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Easy brown bread recipe</title>
  <meta name="description" content="Bake soft brown bread with five ingredients.">
  <meta name="author" content="Muhammad Abdullah">
</head>`,
    },
    "A picture with a clear file name and `alt` text. `loading=\"lazy\"` delays pictures that are far down the page.",
    {
      code: `<img src="brown-bread-sliced.jpg" alt="A sliced loaf of brown bread"
  width="600" height="400" loading="lazy">`,
    },
    "A link whose text and address both say where it goes.",
    { code: `<a href="/easy-brown-bread">Easy brown bread recipe</a>` },

    { heading: "Meta tags and search" },
    {
      table: [
        ["Meta name", "What it says", "Effect on search"],
        ["`description`", "A summary of the page", "May be shown in the results"],
        ["`author`", "Who wrote it", "No ranking boost"],
        ["`keywords`", "A list of words", "Google ignores it. You can leave it out"],
        ["`robots`", "What search engines may do", "`content=\"noindex\"` keeps a page out of results"],
        ["`viewport`", "How to fit a phone screen", "Helps the page work well on phones"],
      ],
    },
    "Many old guides say to fill in `keywords`. That advice is out of date, because people stuffed the list with words that did not match the page.",

    { heading: "Common mistakes" },
    {
      list: [
        "Giving every page the same title, or the title \"Home\".",
        "Repeating a word again and again to rank higher. It reads badly and search engines may push the page down.",
        "Putting important words inside a picture, where search engines may miss them.",
        "Uploading a huge photo and only shrinking it with `width`.",
        "Leaving `noindex` on a page after testing it.",
      ],
    },

    { heading: "Practice" },
    {
      list: [
        "Build a small website about a hobby that is friendly to search engines. Give it a clear title, a description, an author and a favicon.",
        "Use `<header>`, `<nav>`, `<main>` and `<footer>`, with one `<h1>` and `alt` text on every picture.",
        "Choose readable file names, such as `chess-for-beginners.html`.",
      ],
    },
    { note: "Nobody can promise the first place in search results. Write for people first, then use these tags to help search engines understand you." },
  ],
  code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Chess for beginners</title>
    <meta name="description" content="Learn how each chess piece moves.">
    <meta name="author" content="Muhammad Abdullah">
  </head>
  <body>
    <main>
      <h1>Chess for beginners</h1>
      <h2>How the knight moves</h2>
      <p>The knight moves in the shape of the letter L.</p>
    </main>
  </body>
</html>`,
  quiz: [
    ask("What does SEO help with?", ["Making a page easier to find in search", "Making a page password safe", "Drawing pictures"], 0, "SEO helps search engines understand and list your page."),
    ask("Which element is usually shown as the headline of a search result?", ["`<h6>`", "`<title>`", "`<footer>`"], 1, "The `<title>` names the page."),
    ask("What is true about `<meta name=\"keywords\">`?", ["Google ignores it", "It puts you first", "Every page breaks without it"], 0, "It was misused, so Google does not use it."),
    ask("Which address has the best slug?", ["`/p?id=9981`", "`/page1`", "`/easy-brown-bread`"], 2, "People and search engines can read what it is about."),
  ],
};

export default lesson;

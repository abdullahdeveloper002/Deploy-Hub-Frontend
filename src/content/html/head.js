import { ask } from "@/content/ask";

const lesson = {
  id: "head",
  title: "The head element",
  minutes: 4,
  body: [
    "The `<head>` holds information about the page. Visitors do not see it as page content.",
    { table: [
        ["Tag", "Purpose"],
        ["`<title>`", "Name shown on the browser tab"],
        ["`<meta charset=\"utf-8\">`", "Letters and symbols display correctly"],
        ["`<meta name=\"description\">`", "Summary for search engines"],
        ["`<link>`", "Connects a stylesheet or icon"],
        ["`<script>`", "Adds JavaScript"],
    ] },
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
  ],
};

export default lesson;

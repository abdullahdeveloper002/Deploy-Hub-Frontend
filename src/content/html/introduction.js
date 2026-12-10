import { ask } from "@/content/ask";

const lesson = {
  id: "introduction",
  title: "Introduction to HTML",
  minutes: 4,
  body: [
    "HTML (HyperText Markup Language) describes what is on a web page. It uses tags such as `<p>` for a paragraph. Most tags come in pairs: an opening tag, the content, and a closing tag.",
    { list: [
        "`<!DOCTYPE html>` tells the browser this is modern HTML",
        "`<head>` holds information about the page, like its title",
        "`<body>` holds everything you see",
    ] },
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
};

export default lesson;

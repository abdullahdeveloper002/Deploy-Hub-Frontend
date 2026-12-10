import { ask } from "@/content/ask";

const lesson = {
  id: "introduction",
  title: "Introduction to HTML",
  minutes: 6,
  body: [
    "HTML stands for HyperText Markup Language. It describes what is on a web page: headings, paragraphs, links, pictures, buttons and so on. Every website you visit uses HTML.",
    "HTML is not a programming language. It does not calculate or make decisions. It only says what each piece of content is, and your browser (Chrome, Edge, Firefox) shows it on the screen.",

    { heading: "Tags and elements" },
    "You mark up content with tags. A tag is a word inside angle brackets, such as `<p>`. Most tags come in pairs: an opening tag, then the content, then a closing tag with a slash.",
    { code: "<p>I am learning HTML.</p>" },
    { table: [
        ["Part", "Example", "What it does"],
        ["Opening tag", "`<p>`", "Starts the paragraph"],
        ["Content", "I am learning HTML.", "What you see on the page"],
        ["Closing tag", "`</p>`", "Ends the paragraph"],
    ] },
    "The opening tag, the content and the closing tag together are called an element.",

    { heading: "The parts of a page" },
    "Every HTML page has the same basic shape:",
    { code: "<!DOCTYPE html>\n<html>\n  <head>\n    <title>My page</title>\n  </head>\n  <body>\n    <h1>Hello!</h1>\n  </body>\n</html>" },
    { list: [
        "`<!DOCTYPE html>` tells the browser this is a modern HTML page. It is always the first line.",
        "`<html>` wraps the whole page.",
        "`<head>` holds information about the page. You do not see it on the page itself.",
        "`<title>` is the name shown on the browser tab.",
        "`<body>` holds everything you see: text, pictures, links and buttons.",
    ] },

    { heading: "Common mistakes" },
    { list: [
        "Forgetting the closing tag, such as writing `<p>Hello` without `</p>`.",
        "Putting text you want to see inside `<head>` instead of `<body>`.",
        "Closing tags in the wrong order. Close the one you opened last, first: `<p><b>Hi</b></p>`.",
    ] },
    { note: "Below, change the text inside `<h1>` and press Run to see your page update." },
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
    ask("Where does the visible content go?", ["In `<head>`", "In `<body>`", "In `<title>`"], 1, "Everything inside `<body>` is shown on the page."),
  ],
};

export default lesson;

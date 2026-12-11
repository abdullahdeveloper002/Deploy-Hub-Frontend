import { ask } from "@/content/ask";

const lesson = {
  id: "introduction",
  title: "Introduction to HTML",
  minutes: 9,
  body: [
    { definition: "HTML (HyperText Markup Language) is the language that describes the content and structure of a web page." },
    "HTML says what is on a page: headings, paragraphs, links, pictures, buttons and so on. Almost every website you visit uses it.",
    "HTML is not a programming language. It does not calculate or make decisions. It only says what each piece of content is, and your browser (Chrome, Edge, Firefox and others) shows it on the screen.",

    { heading: "Syntax" },
    "You mark up content with tags. A tag is a word inside angle brackets, such as `<p>`. Most tags come in pairs: an opening tag, then the content, then a closing tag with a slash.",
    { syntax: "<tagname>Content</tagname>" },
    {
      table: [
        ["Part", "Example", "What it does"],
        ["Opening tag", "`<p>`", "Marks where the element starts"],
        ["Content", "I am learning HTML.", "What you see on the page"],
        ["Closing tag", "`</p>`", "Marks where the element ends"],
      ],
    },
    "The opening tag, the content and the closing tag together are called an element.",

    { heading: "When to use HTML" },
    {
      list: [
        "To build any web page. HTML is always the starting point.",
        "To give content a structure: what is a title, what is a list and what is a link.",
        "Together with CSS, which changes how the page looks.",
        "Together with JavaScript, which makes the page react to the visitor.",
      ],
    },

    { heading: "Examples" },
    "This is one paragraph element. The browser shows only the sentence, not the tags.",
    { code: `<p>I am learning HTML.</p>` },
    "A heading followed by a paragraph. The browser shows the heading large and bold, with the paragraph under it.",
    {
      code: `<h1>My hobbies</h1>
<p>I like reading and football.</p>`,
    },
    "A complete page. The tab is named \"My page\" and the page itself shows only \"Hello!\".",
    {
      code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>My page</title>
  </head>
  <body>
    <h1>Hello!</h1>
  </body>
</html>`,
    },
    "To try this on your own computer, save the text in a file named `index.html` and open that file in your browser.",

    { heading: "The parts of a page" },
    {
      table: [
        ["Part", "What it does"],
        ["`<!DOCTYPE html>`", "Tells the browser this is a modern HTML page. Write it as the first line"],
        ["`<html>`", "Wraps the whole page. `lang` names its language, for example `en` for English"],
        ["`<head>`", "Holds information about the page. You do not see it on the page itself"],
        ["`<meta charset=\"utf-8\">`", "Makes letters and symbols from all languages show correctly"],
        ["`<title>`", "The name shown on the browser tab"],
        ["`<body>`", "Holds everything you see: text, pictures, links and buttons"],
      ],
    },

    { heading: "HTML, CSS and JavaScript" },
    "A web page is usually made with three languages. Think of a house: HTML is the walls and rooms, CSS is the paint and decoration, and JavaScript is the wiring that makes the lights and the doorbell work.",
    {
      table: [
        ["Language", "Its job", "Example"],
        ["HTML", "Content and structure", "There is a button"],
        ["CSS", "Looks", "The button is green"],
        ["JavaScript", "Behaviour", "A click shows a message"],
      ],
    },
    { flow: ["HTML: structure", "CSS: style", "JavaScript: action"], caption: "The order you usually learn and build them in." },
    "Here all three work together. HTML makes the button, CSS colours it and JavaScript answers the click.",
    {
      code: `<style>
  button { background: seagreen; color: white; }
</style>

<button onclick="alert('Hello!')">Say hello</button>`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting a closing tag, such as writing `<h1>Hello` without `</h1>`. The text after it may look wrong.",
        "Putting text you want to see inside `<head>` instead of `<body>`.",
        "Closing tags in the wrong order. Close the one you opened last, first: `<p><b>Hi</b></p>`.",
        "Saving the file with the wrong ending. A web page file ends in `.html`, not `.txt`.",
      ],
    },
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
    ask("Which part of an element is `</p>`?", ["The opening tag", "The content", "The closing tag"], 2, "A closing tag has a slash before the name."),
    ask("Which line is written first in an HTML page?", ["`<!DOCTYPE html>`", "`<body>`", "`<title>`"], 0, "It tells the browser the page is modern HTML."),
  ],
};

export default lesson;

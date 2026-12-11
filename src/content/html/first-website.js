import { ask } from "@/content/ask";

const lesson = {
  id: "first-website",
  title: "Your first website",
  minutes: 10,
  body: [
    { definition: "A website starts as a plain text file with HTML inside it. A browser reads the file and draws the page." },
    "You need only two things: a text editor to write the file and a browser to open it. You do not need the internet to try your own page.",

    { heading: "Choose a text editor" },
    "Any plain text editor works. A code editor colours your tags and helps you type them, so mistakes are easier to see.",
    {
      table: [
        ["Editor", "Good to know"],
        ["VS Code", "A free code editor from Microsoft. It colours code and closes tags for you"],
        ["Notepad", "Already on Windows. It works, but gives you no help"],
        ["TextEdit", "Already on a Mac. Choose Format, then Make Plain Text, before you type"],
      ],
    },
    "To get VS Code, download it from its official website, `code.visualstudio.com`, and run the installer.",

    { heading: "Make the file" },
    {
      list: [
        "Make a new folder named `my-website`.",
        "Open the folder in your editor and create a file named `index.html`.",
        "Type your HTML and save the file.",
        "Double-click the file. It opens in your browser.",
        "After each change, save the file and reload the page.",
      ],
    },
    "`index.html` is a special name. When someone visits the main address of a website, the server usually sends the file called `index.html`.",
    "A web page file ends in `.html` or `.htm`. Both work, and `.html` is the usual choice.",

    { heading: "Syntax" },
    "Almost every page starts from this shape.",
    {
      syntax: `<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Tab name</title>
  </head>
  <body>
    What you see on the page
  </body>
</html>`,
    },
    "A tag is like a box. It can hold content, or more tags. Here `<head>` and `<body>` sit inside `<html>`, so they are its children and `<html>` is their parent.",
    { tree: ["html", ["head", "title"], ["body", "h1", "p"]], caption: "The family tree of a small page." },

    { heading: "From file to page" },
    { flow: ["Your HTML file", "Browser reads it", "Page on screen"], caption: "The browser shows the content, not the tags." },

    { heading: "Examples" },
    "A first page. The tab shows the title, and the page shows a large heading with a sentence under it.",
    {
      code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Muhammad Abdullah's website</title>
  </head>
  <body>
    <h1>Welcome</h1>
    <p>This is my first web page.</p>
  </body>
</html>`,
    },

    { heading: "Look at the HTML of any page" },
    "Your browser can show you how a website is built.",
    {
      table: [
        ["Tool", "How to open it", "What you see"],
        ["View page source", "`Ctrl+U`, or `Cmd+Option+U` on a Mac", "The HTML file as the server sent it"],
        ["Inspect", "Right-click the page and choose Inspect", "The page as it is now. You can edit it"],
      ],
    },
    "Changes you make with Inspect happen only in your browser. Reload the page and they are gone. The real website did not change.",

    { heading: "Common mistakes" },
    {
      list: [
        "Notepad saving the file as `index.html.txt`. In Save As, choose All files as the type.",
        "Reloading the page before you save the file.",
        "Writing the visible text inside `<head>`. It belongs in `<body>`.",
        "Naming the home page `Index.HTML` or `home page.html`. Use `index.html`, in small letters.",
      ],
    },

    { heading: "Practice" },
    {
      list: [
        "Open a website you like, choose Inspect and change a heading on the screen. Reload and see what happens.",
        "View the page source of that website and copy it into your own `.html` file. Does it become a full copy of the site? Think about why not: pictures, styles, scripts and server data live in other places.",
        "Write some HTML in Notepad and save it as `page.html`. Does it work? It should, because the browser only needs the text and the file ending.",
      ],
    },
    { note: "Do not try to memorise every tag. You will remember them by using them." },
  ],
  code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>My first website</title>
  </head>
  <body>
    <h1>Hello! I am Muhammad Abdullah.</h1>
    <p>I am learning to build websites.</p>
  </body>
</html>`,
  quiz: [
    ask("Which file name is usually shown for the main address of a website?", ["`index.html`", "`main.txt`", "`first.doc`"], 0, "Servers usually send `index.html` when no file is named."),
    ask("Can you write HTML in Notepad?", ["No, only in VS Code", "Yes, if you save it as an `.html` file"], 1, "HTML is plain text. A code editor only makes writing easier."),
    ask("Which element is the parent of `<head>` and `<body>`?", ["`<title>`", "`<html>`", "`<!DOCTYPE html>`"], 1, "Both sit inside `<html>`."),
    ask("You change a website's heading with Inspect. What happens after a reload?", ["The change stays for everyone", "The change is gone"], 1, "Inspect only changes the copy in your browser."),
  ],
};

export default lesson;

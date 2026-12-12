import { ask } from "@/content/ask";

const lesson = {
  id: "favicon",
  title: "Favicon",
  minutes: 5,
  body: [
    { definition: "A favicon is the small icon of a website. Browsers show it on the tab, in bookmarks and in lists of pages." },
    "The icon helps people find your page among many open tabs. You choose it with a `<link>` element inside the `<head>`.",
    "A favicon is a normal image file, usually square. It is shown very small, so a simple shape or one large letter works best.",

    {
      flow: [
        [
          "Your page",
          "`<link rel=\"icon\">` in the head"
        ],
        [
          "The browser",
          "downloads the icon file"
        ],
        [
          "The tab",
          "shows the small icon"
        ]
      ],
      caption: "One `<link>` in the head is all it takes."
    },

    { heading: "Syntax" },
    { syntax: "<link rel=\"icon\" href=\"icon.png\" type=\"image/png\">" },
    {
      table: [
        ["Part", "What it means"],
        ["`<link>`", "Connects the page to another file. It has no closing tag"],
        ["`rel=\"icon\"`", "Says that the file is the page's icon"],
        ["`href`", "The address of the image"],
        ["`type`", "The kind of file. You may leave it out"],
      ],
    },

    { heading: "When to add a favicon" },
    {
      list: [
        "On every real website, so visitors can spot its tab.",
        "When your site has a logo. Use a very simple version of it.",
        "While you build, to tell your test page apart from your live page.",
      ],
    },

    { heading: "Examples" },
    "The usual place is the head, near the title. The icon file sits in the same folder as the page.",
    {
      code: `<head>
  <meta charset="utf-8">
  <title>Green Cafe</title>
  <link rel="icon" href="favicon.png" type="image/png">
</head>`,
    },
    "You can offer more than one file. An SVG icon stays sharp at any size, and the `.ico` file is there for browsers that do not use the SVG.",
    {
      code: `<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/icon.svg" type="image/svg+xml">`,
    },
    "When someone adds your site to the home screen of an iPhone or iPad, a larger icon is used. It has its own `rel` value.",
    { code: `<link rel="apple-touch-icon" href="/apple-touch-icon.png">` },

    { heading: "Icon files" },
    {
      table: [
        ["Format", "Type value", "Good to know"],
        ["ICO", "`image/x-icon`", "The oldest format. One file can hold several sizes"],
        ["PNG", "`image/png`", "Easy to make. Common sizes are 32 by 32 pixels and larger"],
        ["SVG", "`image/svg+xml`", "Sharp at every size. Not every browser shows it"],
      ],
    },
    "If a page names no icon, browsers usually look for a file called `favicon.ico` in the top folder of the website.",

    { heading: "Common mistakes" },
    {
      list: [
        "A wrong path in `href`. The tab then shows a plain default icon.",
        "Using a detailed photo. At tab size it becomes a blur.",
        "Putting the `<link>` in the body. It belongs in the head.",
        "Thinking your change failed when the old icon still shows. Browsers keep icons for a long time, so reload the page or give the new file a new name.",
      ],
    },
    { note: "The preview here is not a browser tab, so you cannot see a favicon in it. The example shows the icon as a picture. To see it on a tab, save the code as an `.html` file and open it." },
  ],
  code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <title>My favicon</title>
    <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 10'><circle cx='5' cy='5' r='5' fill='seagreen'/></svg>">
  </head>
  <body>
    <p>This is how the icon looks when it is large:</p>
    <img width="96" height="96" alt="A green circle"
      src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 10'><circle cx='5' cy='5' r='5' fill='seagreen'/></svg>">
    <p>The preview has no tab, so the favicon itself is not shown.</p>
  </body>
</html>`,
  quiz: [
    ask("Which `rel` value tells the browser that a file is the page icon?", ["`icon`", "`image`", "`stylesheet`"], 0, "`<link rel=\"icon\">` names the favicon."),
    ask("Where does the `<link>` for a favicon go?", ["Inside the `<body>`", "Inside the `<head>`", "After the closing `</html>` tag"], 1, "It is information about the page, so it goes in the head."),
    ask("Which kind of image works best as a favicon?", ["A wide photo", "A page of small text", "A simple square shape"], 2, "The icon is tiny, so only simple shapes stay clear."),
    ask("You changed the icon but still see the old one. What is the likely reason?", ["Icons can never be changed", "The browser saved the old one", "The title is too long"], 1, "Browsers keep favicons for a long time."),
  ],
};

export default lesson;

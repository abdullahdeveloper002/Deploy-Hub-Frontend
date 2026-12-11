import { ask } from "@/content/ask";

const lesson = {
  id: "links-and-images",
  title: "Links and images",
  minutes: 11,
  body: [
    { definition: "A link takes the visitor to another page or place. An image element puts a picture on the page." },
    "A link is an `<a>` element, and its `href` attribute says where it goes. An image is an `<img>` element, and its `src` attribute says which picture file to show. `<img>` has no closing tag.",
    "Always give an image an `alt` attribute. A screen reader reads this text aloud, and the browser shows it if the picture fails to load. If a picture is only decoration, write `alt=\"\"` so that screen readers skip it.",

    { heading: "Syntax" },
    { syntax: "<a href=\"address\">link text</a>\n<img src=\"file\" alt=\"description\" width=\"300\" height=\"200\">" },
    {
      table: [
        ["Part", "What it means"],
        ["`href`", "The address the link goes to"],
        ["`link text`", "What the visitor clicks"],
        ["`src`", "The address of the image file"],
        ["`alt`", "Words that stand in for the picture"],
        ["`width`, `height`", "The size in pixels. They let the browser keep space while the image loads"],
      ],
    },

    { flow: ["Visitor clicks the link", "Browser reads href", "New page opens"], caption: "What happens when a link is used." },

    { heading: "When to use links and images" },
    {
      list: [
        "To let visitors move between the pages of your site.",
        "To send them to another website, an email address or a place further down the page.",
        "To show something that words cannot, such as a product, a person or a chart.",
      ],
    },

    { heading: "Examples" },
    "A link to another page of your own site, and a link that opens an email program.",
    {
      code: `<a href="about.html">About us</a>
<a href="mailto:hello@example.com">Send us an email</a>`,
    },
    "A link whose `href` starts with `#` jumps to the element with that `id` on the same page.",
    {
      code: `<a href="#prices">See prices</a>

<h2 id="prices">Prices</h2>`,
    },
    "An image inside a link can be clicked. Here the `alt` text says where the link goes.",
    {
      code: `<a href="index.html">
  <img src="logo.png" alt="Home page" width="120" height="40">
</a>`,
    },

    "A normal link opens in the same tab. With `target=\"_blank\"` it opens in a new tab.",
    {
      code: `<a href="/contact">Contact us</a>
<a href="/contact" target="_blank">Contact us in a new tab</a>`,
    },
    "A link can hold more than text, for example a heading, a paragraph or a picture. Do not put another link or a button inside it.",
    {
      code: `<a href="/about">
  <h2>About us</h2>
  <p>Read our story.</p>
</a>`,
    },
    "A `src` such as `cat.jpg` is a relative address: the browser looks for the file near your page. If you set only `width`, the browser keeps the shape and works out the height.",
    { code: `<img src="cat.jpg" alt="A grey cat" width="120">` },
    "If the page or the picture is inside another folder, the path must say so. The File paths lesson shows how.",

    { heading: "Link and image attributes" },
    {
      table: [
        ["Attribute", "Used on", "What it does"],
        ["`href`", "`<a>`", "Where the link goes"],
        ["`target=\"_blank\"`", "`<a>`", "Opens the link in a new tab"],
        ["`rel=\"noopener\"`", "`<a>`", "Stops the new tab from controlling your page. Modern browsers already do this for `_blank`"],
        ["`download`", "`<a>`", "Saves a file from your own site instead of opening it"],
        ["`src`", "`<img>`", "Which picture to show"],
        ["`alt`", "`<img>`", "Text for the picture"],
        ["`width`, `height`", "`<img>`", "Size of the picture in pixels"],
        ["`loading=\"lazy\"`", "`<img>`", "Waits to load the picture until it is nearly on screen"],
      ],
    },

    { heading: "Image file types" },
    {
      table: [
        ["Type", "Good for"],
        ["JPEG (`.jpg`)", "Photos"],
        ["PNG (`.png`)", "Sharp drawings, screenshots and see-through backgrounds"],
        ["SVG (`.svg`)", "Logos and icons. It stays sharp at any size"],
        ["WebP (`.webp`)", "Photos and drawings in smaller files"],
        ["GIF (`.gif`)", "Short, simple animations"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Leaving `https://` off another website. `href=\"example.com\"` looks for a file with that name on your own site.",
        "Link text such as \"click here\". Say where the link goes, such as \"View the price list\".",
        "Leaving out `alt`. A screen reader may then read the file name aloud.",
        "Using a very large photo and shrinking it with `width`. The visitor still downloads the whole file.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "Make a page with 5 wallpaper pictures. Use pictures you are free to use, keep them in an `images` folder and give each one `alt` and `width`.",
        "Make a picture that opens Google when someone clicks it.",
        "Then try the bookmarks project in the Projects section.",
      ],
    },
    { note: "The practice window below does not open new tabs, so the `target=\"_blank\"` link may do nothing there. On a normal page it opens a new tab." },
  ],
  code: `<p>
  <a href="https://developer.mozilla.org" target="_blank">Read the MDN docs</a>
</p>

<img
  src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='90'><rect width='160' height='90' fill='orange'/></svg>"
  alt="An orange rectangle"
>`,
  quiz: [
    ask("Which attribute holds a link's address?", ["`src`", "`href`", "`alt`"], 1, "`href` is for links; `src` is for images and scripts."),
    ask("Why add `alt` text to an image?", ["It makes the image bigger", "It describes the image to people who can't see it", "It is the file name"], 1, "Screen readers read the `alt` text aloud."),
    ask("Which attribute opens a link in a new tab?", ["`rel=\"noopener\"`", "`target=\"_blank\"`", "`download`"], 1, "`target` says where the link opens, and `_blank` means a new tab."),
    ask("What should `alt` be for a picture that is only decoration?", ["The file name", "The word \"decoration\"", "Empty: `alt=\"\"`"], 2, "An empty `alt` tells screen readers to skip the picture."),
  ],
};

export default lesson;

import { ask } from "@/content/ask";

const lesson = {
  id: "iframes",
  title: "Iframes",
  minutes: 6,
  body: [
    { definition: "An iframe (inline frame) is a window in your page that shows another page." },
    "An `<iframe>` shows another page inside your page, such as a map or a video player. The inner page keeps its own HTML and styles.",
    "Give every iframe a `title`, so screen reader users know what it holds. `srcdoc` lets you write the inner page directly.",

    {
      layers: [
        "Your page",
        "`<iframe>` box",
        "Another page with its own HTML and CSS"
      ],
      caption: "The frame is a window in your page. The inner page keeps its own styles and does not mix with yours."
    },

    { heading: "Syntax" },
    { syntax: "<iframe src=\"address\" title=\"description\" width=\"600\" height=\"400\"></iframe>" },
    {
      table: [
        ["Part", "What it means"],
        ["`src`", "The address of the page to show"],
        ["`title`", "A short description of what is inside"],
        ["`width`, `height`", "The size of the frame in pixels"],
        ["`</iframe>`", "The closing tag. It is required"],
      ],
    },

    { heading: "When to use iframes" },
    {
      list: [
        "To embed a map, a video or a form from another service.",
        "To show a demo that must not mix its styles with your page.",
        "Not for parts of your own page. Normal elements are simpler.",
      ],
    },

    { heading: "Examples" },
    "A frame that shows another website. Services such as maps and video sites usually give you the code to copy.",
    {
      code: `<iframe src="https://example.com" title="Example website"
  width="400" height="250"></iframe>`,
    },
    "With `srcdoc` the inner page is written in the attribute. The browser shows a small page with one sentence.",
    {
      code: `<iframe title="Greeting" width="300" height="100"
  srcdoc="<p>Good morning!</p>"></iframe>`,
    },
    "`sandbox` blocks most actions of the inner page. Here only scripts are allowed.",
    {
      code: `<iframe src="game.html" title="Small game"
  sandbox="allow-scripts"></iframe>`,
    },

    { heading: "Iframe attributes" },
    {
      table: [
        ["Attribute", "What it does"],
        ["`src`", "The page to show"],
        ["`srcdoc`", "HTML for the inner page. It is used instead of `src`"],
        ["`title`", "Describes the frame"],
        ["`width`, `height`", "Size in pixels"],
        ["`loading=\"lazy\"`", "Waits to load until the frame is nearly on screen"],
        ["`sandbox`", "Limits what the inner page may do"],
        ["`allow`", "Gives permissions such as `fullscreen` or `geolocation`"],
        ["`allowfullscreen`", "Lets the inner page go full screen"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Expecting every website to appear. Many sites forbid being shown in a frame, and the frame stays empty or shows an error.",
        "Leaving out `</iframe>`. The rest of your page may disappear.",
        "Using `allow-scripts` and `allow-same-origin` together for a page from your own site. That page can then remove the sandbox.",
        "Embedding a page you do not trust without `sandbox`.",
      ],
    },
    { note: "The `sandbox` attribute limits what the inner page may do. Add only the permissions it needs." },
  ],
  code: `<h3>A page inside a page</h3>
<iframe title="Small example" width="260" height="100"
  srcdoc="<h4>Hello from inside</h4>"></iframe>`,
  quiz: [
    ask("What does an `iframe` show?", ["Another page", "Only an image"], 0, "It embeds a whole document."),
    ask("Why add a `title` to it?", ["To make it faster", "For screen readers"], 1, "The `title` says what the frame contains."),
    ask("Which attribute holds the HTML of the inner page?", ["`src`", "`srcdoc`", "`sandbox`"], 1, "`srcdoc` takes HTML, while `src` takes an address."),
    ask("Why might another website not show in your iframe?", ["Iframes only show images", "The `title` is too long", "That site does not allow framing"], 2, "Many sites block it for safety."),
  ],
};

export default lesson;

import { ask } from "@/content/ask";

const lesson = {
  id: "comments",
  title: "Comments",
  minutes: 5,
  body: [
    { definition: "A comment is a note in your HTML that the browser does not show on the page." },
    "A comment starts with `<!--` and ends with `-->`. It can be on one line or on many lines.",
    "Comments are for people who read the code, including you a few weeks later. You can also use one to switch off part of a page while testing.",

    {
      compare: [
        {
          title: "What you write",
          code: true,
          lines: [
            "<!-- Main menu -->",
            "<nav>...</nav>",
            "<!-- <p>Old text</p> -->"
          ]
        },
        {
          title: "What the visitor sees",
          tone: "good",
          lines: [
            "The menu",
            "Nothing for the two comments",
            "The old paragraph is switched off"
          ]
        }
      ],
      caption: "The browser reads a comment but never shows it. Anyone who opens the page source can still read it."
    },

    { heading: "Syntax" },
    { syntax: "<!-- your note -->" },
    {
      table: [
        ["Part", "What it means"],
        ["`<!--`", "Starts the comment"],
        ["`your note`", "Any text. It is not shown on the page"],
        ["`-->`", "Ends the comment"],
      ],
    },

    { heading: "When to use comments" },
    {
      list: [
        "To say where a large part of the page starts and ends.",
        "To explain something that is not obvious from the code.",
        "To hide an element for a short time without deleting it.",
        "To leave a reminder about work that is not finished.",
      ],
    },

    { heading: "Examples" },
    "Two comments label a part of the page. The browser shows only the list.",
    {
      code: `<!-- Main menu starts -->
<ul>
  <li>Home</li>
  <li>Contact</li>
</ul>
<!-- Main menu ends -->`,
    },
    "A comment around an element switches it off. Only the second paragraph is shown.",
    {
      code: `<!-- <p>Summer sale is on!</p> -->
<p>Welcome to our shop.</p>`,
    },
    "A longer comment can cover several lines.",
    {
      code: `<!--
  To do:
  add the opening hours
  add a map
-->
<h1>Find us</h1>`,
    },

    { heading: "Comments in web files" },
    "Each language has its own comment marks. Use the ones that match the place you are writing in.",
    {
      table: [
        ["Where you are", "Comment"],
        ["HTML", "`<!-- note -->`"],
        ["CSS, also inside `<style>`", "`/* note */`"],
        ["JavaScript, also inside `<script>`", "`// note` or `/* note */`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting `-->`. Everything after `<!--` disappears from the page.",
        "Putting a comment inside another comment. The first `-->` ends the whole comment, so the rest shows up.",
        "Writing a comment inside a tag, between `<` and `>`. It does not work there.",
        "Writing passwords or private notes in comments.",
      ],
    },
    { note: "Anyone can read comments with \"View source\", so never put secrets in them." },
  ],
  code: `<!-- The main heading -->
<h1>Visible</h1>

<!-- <p>This paragraph is switched off.</p> -->
<p>Remove the comment marks above to bring it back.</p>`,
  quiz: [
    ask("Does the browser show comments on the page?", ["Yes", "No"], 1, "Comments stay in the source but are not displayed."),
    ask("How does a comment start?", ["`<!--`", "`//`"], 0, "`//` is a comment in JavaScript, not in HTML."),
    ask("What happens if you forget `-->`?", ["Only one line is hidden", "The browser shows an error message", "The rest of the page is hidden"], 2, "The comment goes on until it finds `-->`."),
    ask("Which comment is right inside a `<style>` block?", ["`/* note */`", "`<!-- note -->`", "`// note`"], 0, "Inside `<style>` you are writing CSS, so use CSS comments."),
  ],
};

export default lesson;

import { ask } from "@/content/ask";

const lesson = {
  id: "comments",
  title: "Comments",
  minutes: 3,
  body: [
    "A comment is a note for people. The browser ignores it. Write it between `<!--` and `-->`.",
    "Use comments to explain a part of the page, or to switch off some code while testing.",
    { note: "Anyone can read comments with \"View source\", so never put secrets in them." },
  ],
  code: `<!-- The main heading -->
<h1>Visible</h1>

<!-- <p>This paragraph is switched off.</p> -->
<p>Remove the comment marks above to bring it back.</p>`,
  quiz: [
    ask("Does the browser show comments on the page?", ["Yes", "No"], 1, "Comments stay in the source but are not displayed."),
    ask("How does a comment start?", ["`<!--`", "`//`"], 0, "`//` is a comment in JavaScript, not in HTML."),
  ],
};

export default lesson;

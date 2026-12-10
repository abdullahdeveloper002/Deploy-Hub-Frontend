import { ask } from "@/content/ask";

const lesson = {
  id: "elements",
  title: "HTML elements",
  minutes: 4,
  body: [
    "An element is usually an opening tag, some content and a closing tag. Elements can sit inside other elements, and the browser reads them as a tree.",
    "Some elements have no content, so they have no closing tag: `<br>`, `<hr>`, `<img>` and `<input>`.",
    { note: "Close the inner element before the outer one." },
  ],
  code: `<div>
  <h2>A box</h2>
  <p>This paragraph is <strong>inside</strong> the box.</p>
  <hr>
  <p>The line above is an element with no closing tag.</p>
</div>`,
  quiz: [
    ask("Which element has no closing tag?", ["`<br>`", "`<p>`", "`<div>`"], 0, "`<br>` only starts a new line, so there is nothing to close."),
    ask("What is correct nesting?", ["`<b><i>Hi</b></i>`", "`<b><i>Hi</i></b>`"], 1, "The tag opened last is closed first."),
  ],
};

export default lesson;

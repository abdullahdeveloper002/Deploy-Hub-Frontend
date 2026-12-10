import { ask } from "@/content/ask";

const lesson = {
  id: "text",
  title: "Headings and text",
  minutes: 4,
  body: [
    "Headings run from `<h1>` (the most important) to `<h6>`. Use one `<h1>` per page, then `<h2>` for sections inside it.",
    "`<strong>` marks important text and `<em>` marks emphasised text. `<br>` starts a new line and has no closing tag.",
  ],
  code: `<h1>The main title</h1>
<h2>A section</h2>
<p>Some <strong>important</strong> and some <em>emphasised</em> words.</p>
<h2>Another section</h2>
<p>First line<br>Second line</p>`,
  quiz: [
    ask("Which heading is the most important?", ["`<h6>`", "`<h1>`", "`<head>`"], 1, "`<h1>` is the top-level heading. `<head>` is not a heading at all."),
    ask("Which tag marks important text?", ["`<strong>`", "`<big>`", "`<br>`"], 0, "`<strong>` says the words matter, and browsers show them bold."),
  ],
};

export default lesson;

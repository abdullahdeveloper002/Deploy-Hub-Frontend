import { ask } from "@/content/ask";

const lesson = {
  id: "block-inline",
  title: "Block and inline",
  minutes: 4,
  body: [
    "A block element starts on a new line and takes the full width. An inline element only takes the space it needs.",
    { table: [
        ["Block", "Inline"],
        ["`<div>`", "`<span>`"],
        ["`<p>`", "`<a>`"],
        ["`<h1>`", "`<strong>`"],
    ] },
    "`<div>` groups big pieces of a page. `<span>` marks a few words inside a line.",
  ],
  code: `<div style="background:#e8f1ec; padding:8px">I am a div and fill the line.</div>
<p>A <span style="background:#ffe9a8">span</span> sits inside the text.</p>`,
  quiz: [
    ask("Which element is inline?", ["`<div>`", "`<span>`"], 1, "`span` stays in the line of text."),
    ask("A block element...", ["starts on a new line", "never has content"], 0, "Blocks stack on top of each other."),
  ],
};

export default lesson;

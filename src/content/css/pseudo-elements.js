import { ask } from "@/content/ask";

const lesson = {
  id: "pseudo-elements",
  title: "Pseudo-elements",
  minutes: 4,
  body: [
    "A pseudo-element styles a part of an element, or adds a piece that is not in the HTML. It starts with two colons.",
    "`::before` and `::after` need a `content` value to appear.",
    { list: [
        "`::first-line` and `::first-letter`",
        "`::placeholder` the hint inside a field",
        "`::selection` highlighted text",
    ] },
  ],
  code: `<style>
  .tip::before { content: "Tip: "; font-weight: bold; color: #2f6b4f; }
  p::first-letter { font-size: 1.6em; }
  ::selection { background: #ffe9a8; }
</style>

<p class="tip">Select some of this text.</p>
<p>The first letter here is bigger.</p>`,
  quiz: [
    ask("What must `::before` have to show?", ["`content`", "`display: none`"], 0, "Without content it is not created."),
    ask("How many colons do pseudo-elements use?", ["One", "Two"], 1, "Two colons tell them apart from states."),
  ],
};

export default lesson;

import { ask } from "@/content/ask";

const lesson = {
  id: "attributes",
  title: "Attributes",
  minutes: 4,
  body: [
    "Attributes give an element extra information. They go in the opening tag as `name=\"value\"`.",
    { table: [
        ["Attribute", "Used on", "What it does"],
        ["`href`", "a", "Where a link goes"],
        ["`src`", "img", "Which file to show"],
        ["`alt`", "img", "Text for the image"],
        ["`title`", "any element", "Tooltip on hover"],
        ["`lang`", "html", "Language of the page"],
    ] },
  ],
  code: `<p title="You found the tooltip">Hover over this text.</p>
<a href="#more">A link with an href attribute</a>
<p id="more">This paragraph has an id attribute.</p>`,
  quiz: [
    ask("Where are attributes written?", ["In the closing tag", "In the opening tag"], 1, "Attributes always belong to the opening tag."),
    ask("Which attribute adds a tooltip?", ["`title`", "`alt`"], 0, "`title` shows its text when you hover."),
  ],
};

export default lesson;

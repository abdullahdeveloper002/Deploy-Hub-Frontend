import { ask } from "@/content/ask";

const lesson = {
  id: "pseudo-classes",
  title: "Pseudo-classes",
  minutes: 4,
  body: [
    "A pseudo-class styles an element in a certain state. It starts with one colon.",
    { list: [
        "`:hover` the pointer is over it",
        "`:focus-visible` reached with the keyboard",
        "`:first-child` / `:last-child`",
        "`:nth-child(odd)` every other one",
        "`:disabled` switched off",
    ] },
  ],
  code: `<style>
  li:nth-child(odd) { background: #e8f1ec; }
  button:hover { background: #2f6b4f; color: white; }
  button:disabled { opacity: 0.4; }
</style>

<ul><li>One</li><li>Two</li><li>Three</li></ul>
<button>Hover me</button>
<button disabled>Disabled</button>`,
  quiz: [
    ask("Which styles a hovered link?", ["`a:hover`", "`a::hover`"], 0, "States use a single colon."),
    ask("What does `:nth-child(odd)` match?", ["Only the first", "Items 1, 3, 5..."], 1, "Odd positions among siblings."),
  ],
};

export default lesson;

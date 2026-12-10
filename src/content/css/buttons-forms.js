import { ask } from "@/content/ask";

const lesson = {
  id: "buttons-forms",
  title: "Buttons and forms",
  minutes: 4,
  body: [
    "Browsers give buttons and fields their own look. You can replace it with a few properties.",
    { note: "Never remove the focus outline without adding another. Keyboard users need it." },
  ],
  code: `<style>
  input, button { font: inherit; padding: 8px 12px; border-radius: 8px; }
  input { border: 1px solid #ccd5cf; }
  input:focus { outline: 2px solid #2f6b4f; }
  button { border: 0; background: #2f6b4f; color: white; cursor: pointer; }
  button:hover { background: #24553e; }
</style>

<input placeholder="Your email">
<button>Subscribe</button>`,
  quiz: [
    ask("What does `cursor: pointer` show?", ["The hand pointer", "A text cursor"], 0, "It signals something can be clicked."),
    ask("Why keep a focus style?", ["So keyboard users see where they are", "To load faster"], 0, "Focus shows the active control."),
  ],
};

export default lesson;

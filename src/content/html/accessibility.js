import { ask } from "@/content/ask";

const lesson = {
  id: "accessibility",
  title: "Accessibility",
  minutes: 4,
  body: [
    "An accessible page works for everyone, including people who use a keyboard or a screen reader.",
    { list: [
        "Give every image an `alt` text",
        "Connect each input to a `<label>`",
        "Use headings in order",
        "Use `<button>` for actions and `<a>` for going somewhere",
        "Set `lang` on `<html>`",
    ] },
  ],
  code: `<h1>Sign up</h1>
<label for="who">Your name</label>
<input id="who">
<button>Join</button>
<p>Press Tab to move between the field and the button.</p>`,
  quiz: [
    ask("What is alt text for?", ["Describing an image", "Changing its size"], 0, "Screen readers read it aloud."),
    ask("Which element is for an action?", ["`<button>`", "`<div>`"], 0, "Buttons work with the keyboard without extra code."),
  ],
};

export default lesson;

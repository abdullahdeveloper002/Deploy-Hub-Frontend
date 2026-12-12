import { ask } from "@/content/ask";

const lesson = {
  id: "accessibility",
  title: "Accessibility",
  minutes: 7,
  body: [
    { definition: "Accessibility means making a page that everyone can use, including people with disabilities." },
    "An accessible page works for people who use a keyboard instead of a mouse, a screen reader that reads the page aloud, or a large zoom.",
    "Good HTML does much of the work for you. Real buttons, links, headings and labels already behave correctly.",

    {
      compare: [
        {
          title: "A div made to look like a button",
          tone: "bad",
          lines: [
            "The Tab key skips it",
            "A screen reader reads plain text",
            "Enter and Space do nothing"
          ]
        },
        {
          title: "A real button element",
          tone: "good",
          lines: [
            "The Tab key reaches it",
            "A screen reader says it is a button",
            "Enter and Space work"
          ]
        }
      ],
      caption: "Real elements bring keyboard and screen reader support for free."
    },

    { heading: "Syntax" },
    "These are the basic patterns to follow.",
    {
      syntax: `<html lang="en">
<img src="file" alt="description">
<label for="field-id">Label text</label>
<input id="field-id">
<button type="button">Action</button>`,
    },
    {
      table: [
        ["Part", "Why it matters"],
        ["`lang`", "A screen reader uses the right pronunciation"],
        ["`alt`", "People who cannot see the picture get its meaning"],
        ["`for` and `id`", "The field is announced with its label"],
        ["`<button>`", "It works with the keyboard without extra code"],
      ],
    },

    { heading: "When to think about accessibility" },
    {
      list: [
        "From the start. It is easier than fixing a page later.",
        "Every time you add a picture, a field or a control.",
        "When you choose colours and text sizes.",
      ],
    },

    { heading: "Examples" },
    "Good `alt` text gives the meaning. A decoration gets an empty `alt`, so it is skipped.",
    {
      code: `<img src="chart.png" alt="Sales doubled from May to June">
<img src="swirl.png" alt="">`,
    },
    "Use a link to go somewhere and a button to do something. Both can be reached with the Tab key.",
    {
      code: `<a href="help.html">Read the help page</a>
<button type="button">Show more</button>`,
    },
    "A button with only a symbol needs a name. `aria-label` gives one that screen readers read.",
    { code: `<button type="button" aria-label="Close">×</button>` },

    { heading: "Accessibility checklist" },
    {
      table: [
        ["Do this", "With"],
        ["Describe pictures", "`alt`"],
        ["Name every field", "`<label>`"],
        ["Set the page language", "`lang` on `<html>`"],
        ["Give the page an outline", "Headings in order"],
        ["Mark the page areas", "`<header>`, `<nav>`, `<main>`, `<footer>`"],
        ["Use real controls", "`<button>` and `<a href>`"],
        ["Describe embedded pages", "`title` on `<iframe>`"],
        ["Name symbol-only buttons", "`aria-label`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using a clickable `<div>` as a button. The keyboard cannot reach it without extra work.",
        "Removing the focus outline in CSS. Keyboard users then cannot see where they are.",
        "Showing meaning only with colour, such as a red border with no message.",
        "Link text such as \"here\". It means nothing when read on its own.",
        "Adding ARIA attributes where a normal element already does the job.",
      ],
    },
    { note: "Try your page with only the keyboard. Use Tab to move, Enter to follow links, and Enter or Space to press buttons." },
  ],
  code: `<h1>Sign up</h1>
<label for="who">Your name</label>
<input id="who">
<button>Join</button>
<p>Press Tab to move between the field and the button.</p>`,
  quiz: [
    ask("What is alt text for?", ["Describing an image", "Changing its size"], 0, "Screen readers read it aloud."),
    ask("Which element is for an action?", ["`<button>`", "`<div>`"], 0, "Buttons work with the keyboard without extra code."),
    ask("Which key usually moves to the next link or field?", ["Enter", "Space", "Tab"], 2, "Tab moves forward and Shift+Tab moves back."),
    ask("What does `aria-label` give an element?", ["A name that screen readers read", "A tooltip for mouse users", "A new colour"], 0, "It is useful when a control has no visible text."),
  ],
};

export default lesson;

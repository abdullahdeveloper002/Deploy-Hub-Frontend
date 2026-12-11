import { ask } from "@/content/ask";

const lesson = {
  id: "attributes",
  title: "Attributes",
  minutes: 7,
  body: [
    { definition: "An attribute is extra information about an element, written inside its opening tag." },
    "Most attributes are written as `name=\"value\"`. The name says what you are setting, and the value says what to set it to. One element can have several attributes, separated by spaces.",
    "Some attributes are switches and need no value. These are called boolean attributes. If the name is there, the setting is on. For example, `disabled` turns a button off.",

    { heading: "Syntax" },
    { syntax: "<tagname name=\"value\">content</tagname>\n<tagname booleanname>content</tagname>" },
    {
      table: [
        ["Part", "What it means"],
        ["`name`", "The attribute you are setting, such as `href`"],
        ["`=`", "Joins the name to its value"],
        ["`\"value\"`", "The setting, written in quotes"],
        ["`booleanname`", "A switch such as `disabled` or `required`. Its presence turns it on"],
      ],
    },

    { cells: ["<a", "href", "=", "\"a.html\"", ">"], mark: [1, 3], under: ["tag", "name", "", "value", ""], caption: "An opening tag with one attribute." },
    "You can write the value in double quotes or in single quotes. Double quotes are the most common. Single quotes help when the value itself has double quotes in it.",
    { code: `<p title='The "best" cake'>Hover over me</p>` },

    { heading: "When to use attributes" },
    {
      list: [
        "To give an element something it needs to work, such as the address of a link.",
        "To describe an element, such as the text for an image.",
        "To name an element with `id` or `class`, so CSS and JavaScript can find it.",
      ],
    },

    { heading: "Examples" },
    "`href` gives a link its address, and `title` adds a small tooltip when the mouse rests on it.",
    { code: `<a href="https://example.com" title="Opens the example site">Visit the site</a>` },
    "An image needs several attributes: the file, a description and its size in pixels.",
    { code: `<img src="cat.jpg" alt="A grey cat asleep" width="300" height="200">` },
    "`disabled` is a boolean attribute. The button looks faded and cannot be pressed.",
    { code: `<button disabled>Send</button>` },

    { heading: "Common attributes" },
    {
      table: [
        ["Attribute", "Used on", "What it does"],
        ["`href`", "`<a>`, `<link>`", "The address of a link or a linked file"],
        ["`src`", "`<img>`, `<script>`, `<iframe>`", "Which file to load"],
        ["`alt`", "`<img>`", "Text that stands in for the image"],
        ["`width`, `height`", "`<img>`, `<video>`, `<iframe>`", "The size in pixels"],
        ["`id`", "Any element", "A unique name for one element"],
        ["`class`", "Any element", "A name shared by a group of elements"],
        ["`style`", "Any element", "CSS for this one element"],
        ["`title`", "Any element", "Extra text shown as a tooltip"],
        ["`lang`", "Any element, usually `<html>`", "The language of the content"],
        ["`disabled`", "Buttons and form fields", "Turns the control off"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Leaving out the quotes when the value has spaces. `class=big note` sets only `big` as the class.",
        "Putting an attribute in the closing tag. Attributes go in the opening tag only.",
        "Writing the same attribute twice. The browser keeps the first and ignores the second.",
        "Writing `disabled=\"false\"` to switch something on again. It is still disabled. Remove the attribute instead.",
        "Pasting curly quotes from a text document. Use straight quotes.",
      ],
    },
    { note: "Do not put important information only in `title`. People on touch screens usually cannot see it." },
  ],
  code: `<p title="You found the tooltip">Hover over this text.</p>
<a href="#more">A link with an href attribute</a>
<p id="more">This paragraph has an id attribute.</p>`,
  quiz: [
    ask("Where are attributes written?", ["In the closing tag", "In the opening tag"], 1, "Attributes always belong to the opening tag."),
    ask("Which attribute adds a tooltip?", ["`title`", "`alt`"], 0, "`title` shows its text when you hover."),
    ask("What does `disabled=\"false\"` do to a button?", ["It turns the button on", "It hides the button", "The button is still disabled"], 2, "A boolean attribute is on whenever it is present."),
    ask("Which is written correctly?", ["`<a href=\"page.html\">Next</a>`", "`<a>Next</a href=\"page.html\">`", "`<a=\"page.html\">Next</a>`"], 0, "The attribute goes in the opening tag, after the tag name."),
  ],
};

export default lesson;

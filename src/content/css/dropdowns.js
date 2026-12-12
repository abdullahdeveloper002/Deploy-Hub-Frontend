import { ask } from "@/content/ask";

const lesson = {
  id: "dropdowns",
  title: "Dropdowns",
  minutes: 8,
  body: [
    { definition: "A dropdown is a small panel, such as a menu of links, that stays hidden until the user opens it and then appears over the page." },
    "A CSS dropdown has three parts: a wrapper, a trigger such as a button, and the panel. The wrapper is `position: relative`, so the panel can be placed under the trigger. The panel is `position: absolute`, so it does not push other content down.",
    {
      tree: ["div.dropdown", ["button"], ["ul.menu", ["li"], ["li"]]],
      mark: ["ul.menu"],
      caption: "`.dropdown` has `position: relative`. `.menu` has `position: absolute` and `top: 100%`, so it sits right under the button and hides with `display: none`.",
    },
    {
      flow: [["Menu hidden", "display: none"], ["Mouse or Tab arrives", ":hover or :focus-within"], ["Menu shown", "display: block"]],
      via: ["wrapper gets", "rule matches"],
      mark: [2],
      caption: "The wrapper's state decides whether the panel is shown.",
    },

    { heading: "Syntax" },
    { syntax: ".wrapper {\n  position: relative;\n}\n.panel {\n  display: none;\n  position: absolute;\n  top: 100%;\n  left: 0;\n}\n.wrapper:hover .panel,\n.wrapper:focus-within .panel {\n  display: block;\n}" },
    { table: [
        ["Part", "What it means"],
        ["`position: relative`", "The panel is measured from the wrapper"],
        ["`display: none`", "The panel starts hidden"],
        ["`top: 100%`", "The panel begins at the bottom edge of the wrapper"],
        ["`:hover`", "Opens it while the mouse is over the wrapper"],
        ["`:focus-within`", "Opens it while the keyboard focus is inside the wrapper"],
    ] },

    { heading: "When to use a dropdown" },
    { list: [
        "For a few extra links under one item in a header.",
        "For an account menu with actions such as settings and sign out.",
        "To save space on a small screen.",
        "Not for the most important links. People may never open the menu.",
    ] },

    { heading: "Examples" },
    "This menu opens on hover, and also when someone reaches the button with the Tab key. Focus then moves into the links.",
    { code: ".dropdown {\n  position: relative;\n  display: inline-block;\n}\n.menu {\n  display: none;\n  position: absolute;\n  top: 100%;\n  left: 0;\n  min-width: 160px;\n}\n.dropdown:hover .menu,\n.dropdown:focus-within .menu {\n  display: block;\n}" },
    "A menu near the right side of the screen should open towards the left, so it does not leave the page.",
    { code: ".menu.end {\n  left: auto;\n  right: 0;\n}" },
    "For a menu that opens with a click or a tap, use the `details` element. The browser opens and closes it, with a mouse, a finger or the keyboard.",
    { code: "<details class=\"more\">\n  <summary>More</summary>\n  <ul class=\"panel\">\n    <li><a href=\"#help\">Help</a></li>\n  </ul>\n</details>\n\n<style>\n  .more { position: relative; width: fit-content; }\n  .more .panel { position: absolute; top: 100%; left: 0; }\n</style>" },

    { heading: "Ways to open a dropdown" },
    { table: [
        ["Method", "Mouse", "Keyboard", "Touch"],
        ["`:hover` only", "Yes", "No", "Not reliable"],
        ["`:hover` and `:focus-within`", "Yes", "Yes", "Depends on the browser"],
        ["`details` and `summary`", "Click", "Enter or Space", "Tap"],
        ["The HTML `popover` attribute", "Click", "Enter or Space", "Tap"],
    ] },
    "Some browsers, such as Safari, do not give a button focus when it is clicked or tapped. So when a menu must work well on phones, open it with a click, not with CSS states alone. A `popover` also closes with the Escape key or a click outside it.",

    { heading: "Common mistakes" },
    { list: [
        "Using only `:hover`. Keyboard users can never open the menu.",
        "Leaving a gap between the button and the menu. The menu closes while the mouse crosses it.",
        "Forgetting `position: relative` on the wrapper, so the menu appears in the wrong place.",
        "Hiding the menu with only `opacity: 0`. The invisible links can still be clicked.",
        "Using a `div` as the trigger. It cannot take focus. Use a `button`.",
    ] },
    { note: "Test your menu without a mouse: use only Tab, Shift + Tab and Enter." },
  ],
  code: `<style>
  .dropdown { position: relative; display: inline-block; }
  button { padding: 8px 16px; border: 0; border-radius: 6px; background: #2f6b4f; color: white; }
  .menu {
    display: none; position: absolute; top: 100%; left: 0; min-width: 160px;
    margin: 0; padding: 4px 0; list-style: none;
    background: white; border: 1px solid #ccd5cf; border-radius: 6px;
  }
  .menu a { display: block; padding: 6px 12px; color: #161b18; text-decoration: none; }
  .menu a:hover, .menu a:focus-visible { background: #e8f1ec; }
  .dropdown:hover .menu, .dropdown:focus-within .menu { display: block; }
</style>

<div class="dropdown">
  <button type="button">Courses</button>
  <ul class="menu">
    <li><a href="#html">HTML</a></li>
    <li><a href="#css">CSS</a></li>
    <li><a href="#js">JavaScript</a></li>
  </ul>
</div>
<p>Point at the button, or Tab to it.</p>`,
  quiz: [
    ask("Why is the wrapper `position: relative`?", ["So the menu is placed against the wrapper", "So the menu is hidden", "So the button can be clicked"], 0, "The `absolute` menu measures `top` and `left` from it."),
    ask("Which lets keyboard users keep the menu open?", ["`:active`", "`:visited`", "`:focus-within`"], 2, "It matches while anything inside the wrapper has focus."),
    ask("What goes wrong with a gap between the button and a hover menu?", ["The menu opens twice", "The menu closes before the mouse reaches it", "The links change colour"], 1, "In the gap the pointer is over neither part."),
    ask("Which opens on click, tap and keyboard without any script?", ["A `div` with `:hover`", "The `details` element", "A `span` with `:active`"], 1, "`details` and `summary` have this behaviour built in."),
  ],
};

export default lesson;

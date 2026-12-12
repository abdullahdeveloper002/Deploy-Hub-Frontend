import { ask } from "@/content/ask";

const lesson = {
  id: "tooltips",
  title: "Tooltips",
  minutes: 8,
  body: [
    { definition: "A tooltip is a small box of text that appears next to an element when the user points at it or moves keyboard focus to it." },
    "To build one, put the trigger and the tooltip text in a wrapper with `position: relative`. Hide the text, place it with `position: absolute`, and show it on hover and focus. A tooltip is for a short extra hint, never for something the user must read.",
    {
      tree: ["span.wrapper", ["button"], ["span.tooltip"]],
      mark: ["span.tooltip"],
      caption: "The wrapper is `position: relative`. The tooltip is `position: absolute` and `bottom: 100%`, so it floats above the button.",
    },
    {
      compare: [
        { title: ":hover only", tone: "bad", lines: ["Mouse users see the tip.", "Keyboard users never see it."] },
        { title: ":hover and :focus-within", tone: "good", lines: ["Mouse users see the tip.", "Keyboard users see it too."] },
      ],
      caption: "Show the tooltip for both pointing and keyboard focus.",
    },

    { heading: "Syntax" },
    { syntax: ".wrapper {\n  position: relative;\n}\n.tooltip {\n  position: absolute;\n  bottom: 100%;\n  visibility: hidden;\n}\n.wrapper:hover .tooltip,\n.wrapper:focus-within .tooltip {\n  visibility: visible;\n}" },
    { table: [
        ["Part", "What it means"],
        ["`.wrapper`", "Holds the trigger and the tooltip together"],
        ["`bottom: 100%`", "Puts the tooltip above the wrapper"],
        ["`visibility: hidden`", "Hidden, and cannot be clicked"],
        ["`:hover`", "Shows it while the mouse is over the wrapper"],
        ["`:focus-within`", "Shows it while the trigger has keyboard focus"],
    ] },

    { heading: "When to use a tooltip" },
    { list: [
        "To name a button that shows only an icon (the button still needs a name for screen readers).",
        "To explain a short word or setting.",
        "To show a keyboard shortcut.",
        "Not for errors, instructions or prices. Put those on the page where everyone sees them.",
    ] },

    { heading: "Examples" },
    "The HTML links the button to its hint with `aria-describedby`, so screen readers can read the hint too.",
    { code: "<span class=\"wrapper\">\n  <button type=\"button\" aria-describedby=\"save-tip\">Save</button>\n  <span class=\"tooltip\" role=\"tooltip\" id=\"save-tip\">Ctrl + S</span>\n</span>" },
    "The tooltip is centred above the button. `left: 50%` moves its left edge to the middle, and `translateX` pulls it back by half its own width.",
    { code: ".tooltip {\n  position: absolute;\n  bottom: calc(100% + 6px);\n  left: 50%;\n  transform: translateX(-50%);\n  width: max-content;\n  max-width: 200px;\n}" },
    "A small arrow is made with `::after`. Only the top border has a colour, so it looks like a triangle.",
    { code: ".tooltip::after {\n  content: \"\";\n  position: absolute;\n  top: 100%;\n  left: 50%;\n  margin-left: -6px;\n  border: 6px solid transparent;\n  border-top-color: #161b18;\n}" },

    { heading: "Where to place a tooltip" },
    { table: [
        ["Side", "Main values"],
        ["Above", "`bottom: 100%` and `left: 50%`"],
        ["Below", "`top: 100%` and `left: 50%`"],
        ["Left", "`right: 100%` and `top: 50%`"],
        ["Right", "`left: 100%` and `top: 50%`"],
    ] },
    "For left and right, centre with `transform: translateY(-50%)`.",
    "Touch screens have no real hover. A tap may show the tooltip in one browser and not in another. Keep the page fully usable for someone who never sees it.",

    { heading: "Common mistakes" },
    { list: [
        "Showing the tooltip on `:hover` only. Keyboard users never see it.",
        "Putting it on text that cannot take focus. Use a `button` or a link as the trigger.",
        "Relying on the HTML `title` attribute. It is not shown for keyboard or touch users in most browsers.",
        "Leaving out `width: max-content`. The tooltip can become very thin, with one word on each line.",
        "Leaving a big gap, so the tooltip closes when the mouse tries to move onto it.",
        "Placing it near the edge of the screen, where part of it is cut off.",
    ] },
    { note: "People should be able to close a tooltip with the Escape key without moving the mouse. CSS alone cannot do that, so real sites add a little JavaScript." },
  ],
  code: `<style>
  .wrapper { position: relative; display: inline-block; margin: 64px 0 0 70px; }
  button { padding: 8px 16px; }
  .tooltip {
    position: absolute; bottom: calc(100% + 6px); left: 50%; transform: translateX(-50%);
    width: max-content; max-width: 180px; padding: 6px 10px; border-radius: 6px;
    background: #161b18; color: white; font-size: 14px;
    visibility: hidden; opacity: 0; transition: opacity 0.2s, visibility 0.2s;
  }
  .tooltip::after {
    content: ""; position: absolute; top: 100%; left: 50%; margin-left: -6px;
    border: 6px solid transparent; border-top-color: #161b18;
  }
  .wrapper:hover .tooltip, .wrapper:focus-within .tooltip { visibility: visible; opacity: 1; }
</style>

<span class="wrapper">
  <button type="button" aria-describedby="save-tip">Save</button>
  <span class="tooltip" role="tooltip" id="save-tip">Keeps your work</span>
</span>
<p>Point at the button, or Tab to it.</p>`,
  quiz: [
    ask("Which two states should show a tooltip?", ["`:hover` and `:focus-within`", "`:visited` and `:active`", "`:checked` and `:disabled`"], 0, "One covers the mouse and the other the keyboard."),
    ask("Which places a tooltip above its wrapper?", ["`top: 100%`", "`bottom: 100%`", "`left: 100%`"], 1, "Its bottom edge sits at the top of the wrapper."),
    ask("What is a tooltip suitable for?", ["An error message for a form", "A price the buyer must know", "A short extra hint"], 2, "Some people never see tooltips, so nothing essential goes in them."),
    ask("What does `aria-describedby` do here?", ["It positions the tooltip", "It shows the tooltip on touch screens", "It connects the hint to the button for screen readers"], 2, "It points to the `id` of the tooltip."),
  ],
};

export default lesson;

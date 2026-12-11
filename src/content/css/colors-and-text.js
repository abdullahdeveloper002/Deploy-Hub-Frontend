import { ask } from "@/content/ask";

const lesson = {
  id: "colors-and-text",
  title: "Colours and text",
  minutes: 10,
  body: [
    { definition: "CSS colour and text properties set the colour of things and how text is sized, spaced and lined up." },
    "Colours can be names (`tomato`), hex codes (`#c2410c`) or functions such as `rgb()` and `hsl()`.",
    "For text, the properties you will use most are `font-size`, `font-weight`, `line-height` and `text-align`.",

    { heading: "Syntax" },
    { syntax: "selector {\n  color: colour-value;\n  background-color: colour-value;\n  text-align: alignment;\n}" },
    { table: [
        ["Part", "What it means"],
        ["`color`", "The colour of the text"],
        ["`background-color`", "The colour behind the element"],
        ["`colour-value`", "A name, a hex code, `rgb()` or `hsl()`"],
        ["`alignment`", "`left`, `center`, `right` or `justify`"],
    ] },

    "`color` sets the colour of the text inside an element. `background-color` sets the colour behind it. Both accept every kind of colour value.",
    { code: "p {\n  color: red;\n}\n\n.brown {\n  background-color: brown;\n  color: white;\n}" },
    { heading: "Ways to write a colour" },
    { table: [
        ["Form", "Example", "How it works"],
        ["Name", "`tomato`", "One of about 150 ready-made names"],
        ["Hex", "`#c2410c`", "Two characters each for red, green and blue"],
        ["Short hex", "`#fff`", "Each character is doubled, so this is `#ffffff`"],
        ["RGB", "`rgb(194 65 12)`", "Red, green and blue from 0 to 255"],
        ["Transparent RGB", "`rgb(0 0 0 / 0.5)`", "The last value is the opacity, from 0 to 1"],
        ["HSL", "`hsl(25 10% 35%)`", "Hue (0 to 360), saturation and lightness"],
    ] },
    "You can also write `rgb()` and `hsl()` with commas, as in `hsl(25, 10%, 35%)`.",
    "You may also see `rgba()` and `hsla()`. The `a` stands for alpha, which means how solid the colour is: `0` is invisible and `1` is solid. Today `rgb()` and `hsl()` accept the alpha value too, so `rgba(0, 0, 0, 0.5)` and `rgb(0 0 0 / 0.5)` are the same colour.",
    { cells: ["#", "ff", "71", "80"], under: ["", "red", "green", "blue"], caption: "The hex code #ff7180 has two characters for each of red, green and blue." },

    { heading: "Examples" },
    "A centred, dark orange heading.",
    { code: "h2 {\n  color: #c2410c;\n  text-align: center;\n}" },
    "Small capital labels with a little extra space between the letters.",
    { code: ".label {\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  font-weight: 700;\n}" },
    "A link with no underline, which gets one when the mouse is over it.",
    { code: "a { text-decoration: none; }\na:hover { text-decoration: underline; }" },

    "`text-decoration` draws a line over, under or through the text, and `none` removes it. `text-transform` changes the letter case without changing the HTML.",
    { code: ".old-price { text-decoration: line-through; }\n.top      { text-decoration: overline; }\np.shout   { text-transform: uppercase; }\np.quiet   { text-transform: lowercase; }" },
    "`line-height` sets the height of each line of text. A value below `1` squeezes the lines until they overlap. Around `1.5` is comfortable to read.",
    { code: ".tight { line-height: 0.7; }\n.easy  { line-height: 1.5; }" },
    { heading: "Text properties" },
    { table: [
        ["Property", "What it does", "Common values"],
        ["`color`", "Text colour", "Any colour"],
        ["`font-size`", "Size of the text", "`1rem`, `18px`"],
        ["`font-weight`", "Thickness", "`400`, `700`"],
        ["`line-height`", "Height of each line", "`1.5`"],
        ["`text-align`", "Lines up the text", "`left`, `center`, `right`"],
        ["`text-decoration`", "Lines on the text", "`underline`, `line-through`, `none`"],
        ["`text-transform`", "Changes the letter case", "`uppercase`, `capitalize`"],
        ["`text-shadow`", "A shadow behind letters", "`1px 1px 2px gray`"],
    ] },

    { heading: "Common mistakes" },
    { list: [
        "Writing `text-color` or `font-color`. The property is just `color`.",
        "Forgetting the `#` in a hex code.",
        "Using pale text on a pale background. Normal text should have a contrast of at least 4.5 to 1.",
        "Putting `text-align` on a `span` to centre it. Set it on the block that contains the text.",
    ] },
    { heading: "Practice" },
    { list: [
        "Make a dark blue navigation bar (`darkblue`) with light coloured items.",
        "Change the background of the main container of your page to dark red (`darkred`) and pick a text colour you can still read.",
        "Write the same orange as a name, a hex code, `rgb()` and `hsl()`.",
    ] },
    { note: "Size text in `rem` so it follows the reader's own font-size setting. `1rem` is usually 16px." },
  ],
  code: `<style>
  body { font-family: system-ui, sans-serif; line-height: 1.6; }
  h2 { color: #c2410c; font-size: 2rem; text-align: center; }
  p  { color: hsl(25, 10%, 35%); font-weight: 500; }
</style>

<h2>Warm and readable</h2>
<p>Good line spacing makes long text much easier to read.</p>`,
  quiz: [
    ask("Which unit follows the reader's font setting?", ["`px`", "`rem`", "`cm`"], 1, "`rem` is based on the root font size."),
    ask("Which property changes text colour?", ["`text-color`", "`font-color`", "`color`"], 2, "It is simply `color`."),
    ask("Which colour is `#ffffff`?", ["White", "Black", "Red"], 0, "`ff` is the highest amount of red, green and blue."),
    ask("Which property centres the text in a paragraph?", ["`align-text`", "`text-align`", "`text-center`"], 1, "Use `text-align: center`."),
  ],
};

export default lesson;

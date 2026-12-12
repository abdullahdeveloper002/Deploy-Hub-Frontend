import { ask } from "@/content/ask";

const lesson = {
  id: "svg",
  title: "SVG graphics",
  minutes: 8,
  body: [
    { definition: "SVG (Scalable Vector Graphics) is a way to draw pictures with tags. Each shape is an element." },
    "An SVG picture is made of shapes and lines, not of coloured dots. The browser draws it again at any size, so it always stays sharp.",
    "You can write an `<svg>` element straight into your HTML. Positions are counted from the top left corner: `x` goes to the right and `y` goes down.",

    {
      graph: {
        nodes: {
          "(0,0)": [
            0,
            0
          ],
          "(100,0)": [
            2,
            0
          ],
          "(0,50)": [
            0,
            1
          ],
          "(100,50)": [
            2,
            1
          ]
        },
        edges: [
          [
            "(0,0)",
            "(100,0)"
          ],
          [
            "(0,0)",
            "(0,50)"
          ],
          [
            "(100,0)",
            "(100,50)"
          ],
          [
            "(0,50)",
            "(100,50)"
          ]
        ],
        mark: [
          "(0,0)"
        ]
      },
      caption: "A picture 100 wide and 50 high. The start is the top left corner. `x` grows to the right and `y` grows downward."
    },

    { heading: "Syntax" },
    {
      syntax: `<svg width="200" height="100" viewBox="0 0 200 100">
  <rect x="10" y="10" width="80" height="60" fill="green" />
</svg>`,
    },
    {
      table: [
        ["Part", "What it means"],
        ["`<svg>`", "The drawing area"],
        ["`width`, `height`", "How big the picture is on the page"],
        ["`viewBox`", "The drawing's own grid: start x, start y, width and height"],
        ["`<rect>`", "A rectangle"],
        ["`x`, `y`", "The top left corner of the rectangle"],
        ["`fill`", "The colour inside the shape"],
      ],
    },

    { heading: "When to use SVG" },
    {
      list: [
        "For logos and icons, which must look sharp at every size.",
        "For simple charts, maps and diagrams.",
        "When one shape should react to the mouse or be styled with CSS.",
        "Not for photos. Use an image format such as JPEG or WebP for those.",
      ],
    },

    { heading: "Examples" },
    "A circle with a dark edge. `cx` and `cy` give the centre and `r` gives the radius.",
    {
      code: `<svg width="120" height="120">
  <circle cx="60" cy="60" r="50" fill="gold" stroke="black" stroke-width="4" />
</svg>`,
    },
    "A triangle made with `<polygon>`. The `points` list holds one `x,y` pair for each corner.",
    {
      code: `<svg width="120" height="100">
  <polygon points="60,10 110,90 10,90" fill="seagreen" />
</svg>`,
    },
    "A button shape with text on it. `text-anchor=\"middle\"` centres the text on its `x` position.",
    {
      code: `<svg width="160" height="60">
  <rect width="160" height="60" rx="12" fill="navy" />
  <text x="80" y="37" text-anchor="middle" fill="white">Start</text>
</svg>`,
    },

    { heading: "Shapes and attributes" },
    {
      table: [
        ["Element", "What it draws", "Main attributes"],
        ["`<rect>`", "A rectangle", "`x`, `y`, `width`, `height`, `rx`"],
        ["`<circle>`", "A circle", "`cx`, `cy`, `r`"],
        ["`<ellipse>`", "An oval", "`cx`, `cy`, `rx`, `ry`"],
        ["`<line>`", "A straight line", "`x1`, `y1`, `x2`, `y2`, `stroke`"],
        ["`<polyline>`", "Joined straight lines", "`points`"],
        ["`<polygon>`", "A closed shape", "`points`"],
        ["`<path>`", "Any shape, with curves", "`d`"],
        ["`<text>`", "Words", "`x`, `y`, `text-anchor`"],
      ],
    },
    "`fill` colours the inside and is black if you leave it out. `stroke` colours the outline and there is none until you set it. `stroke-width` sets how thick the outline is.",

    { heading: "Common mistakes" },
    {
      list: [
        "Drawing a `<line>` without `stroke`. Nothing appears.",
        "Drawing outside the area. Shapes beyond the edge of the drawing are cut off.",
        "Expecting a `<polyline>` to be only a line. It is filled in black unless you write `fill=\"none\"`.",
        "Leaving `xmlns=\"http://www.w3.org/2000/svg\"` out of a separate `.svg` file. Inside HTML you do not need it, but a file does.",
        "Giving no description. Add a `<title>` inside the `<svg>` when the picture carries meaning.",
      ],
    },
    { note: "A saved `.svg` file can be used like any image, with `<img src=\"logo.svg\" alt=\"Company logo\">`." },
  ],
  code: `<style>
  .sun { fill: orange; }
  .sun:hover { fill: tomato; }
</style>

<svg width="260" height="160" viewBox="0 0 260 160" role="img">
  <title>A house under the sun</title>
  <circle class="sun" cx="210" cy="40" r="25" />
  <polygon points="40,80 100,30 160,80" fill="firebrick" />
  <rect x="50" y="80" width="100" height="70" fill="tan" />
  <rect x="87" y="108" width="26" height="42" fill="saddlebrown" />
  <line x1="0" y1="150" x2="260" y2="150" stroke="green" stroke-width="6" />
</svg>
<p>Point at the sun to change its colour.</p>`,
  quiz: [
    ask("What happens to an SVG picture when you make it bigger?", ["It stays sharp", "It becomes blurry", "It disappears"], 0, "The shapes are drawn again at the new size."),
    ask("Which attribute sets the radius of a `<circle>`?", ["`width`", "`radius`", "`r`"], 2, "A circle uses `cx`, `cy` and `r`."),
    ask("Which attribute colours the outline of a shape?", ["`fill`", "`stroke`", "`border`"], 1, "`stroke` is the outline and `fill` is the inside."),
    ask("In SVG, which way does `y` grow?", ["Up", "Down", "To the right"], 1, "The point 0,0 is the top left corner."),
  ],
};

export default lesson;

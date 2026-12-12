import { ask } from "@/content/ask";

const lesson = {
  id: "canvas",
  title: "Canvas",
  minutes: 8,
  body: [
    { definition: "The `<canvas>` element is an empty drawing area in the page. You draw on it with JavaScript." },
    "The tag only makes the space. A script asks the canvas for a drawing tool, called the context, and gives it orders such as fill this rectangle.",
    "A canvas is made of pixels (small coloured dots). After a shape is drawn, the canvas does not remember it as an object. To move something, you clear the area and draw again.",

    {
      flow: [
        [
          "`<canvas>`",
          "makes an empty space"
        ],
        [
          "`getContext(\"2d\")`",
          "gives you the drawing tool"
        ],
        [
          "`fillRect`, `arc`, ...",
          "draw with orders"
        ],
        [
          "Pixels",
          "nothing is remembered as an object"
        ]
      ],
      caption: "Draw something once and it is only pixels. To move it, clear the canvas and draw again."
    },

    { heading: "Syntax" },
    {
      syntax: `<canvas id="board" width="300" height="150"></canvas>

<script>
  const canvas = document.getElementById("board");
  const ctx = canvas.getContext("2d");
  ctx.fillRect(20, 20, 100, 50);
</script>`,
    },
    {
      table: [
        ["Part", "What it means"],
        ["`width`, `height`", "The size of the drawing area in pixels. The default is 300 by 150"],
        ["`getContext(\"2d\")`", "Gives the tool for flat drawing"],
        ["`ctx`", "A common short name for that tool"],
        ["`fillRect(x, y, width, height)`", "Draws a filled rectangle. `x` and `y` are its top left corner"],
        ["`</canvas>`", "The closing tag. It is required"],
      ],
    },

    { heading: "When to use canvas" },
    {
      list: [
        "For games and moving pictures with many items.",
        "For drawing apps, where the visitor paints on the page.",
        "To change the pixels of a photo.",
        "For a few shapes that must stay sharp or react one by one, SVG is usually easier.",
      ],
    },

    { heading: "Examples" },
    "A filled square and an empty one. Set the colour before you draw.",
    {
      code: `<canvas id="a" width="200" height="100"></canvas>
<script>
  const ctx = document.getElementById("a").getContext("2d");
  ctx.fillStyle = "seagreen";
  ctx.fillRect(10, 10, 70, 70);
  ctx.strokeStyle = "navy";
  ctx.strokeRect(100, 10, 70, 70);
</script>`,
    },
    "A circle is drawn as a path. `arc` takes the centre, the radius and the start and end angles. `Math.PI * 2` is a full turn.",
    {
      code: `<canvas id="b" width="120" height="120"></canvas>
<script>
  const ctx = document.getElementById("b").getContext("2d");
  ctx.beginPath();
  ctx.arc(60, 60, 50, 0, Math.PI * 2);
  ctx.fillStyle = "gold";
  ctx.fill();
</script>`,
    },
    "A loop draws a small bar chart. Each bar starts lower or higher so that all of them stand on the same line.",
    {
      code: `<canvas id="c" width="220" height="120"></canvas>
<script>
  const ctx = document.getElementById("c").getContext("2d");
  const values = [40, 90, 65];
  for (let i = 0; i < values.length; i++) {
    ctx.fillRect(20 + i * 60, 110 - values[i], 40, values[i]);
  }
</script>`,
    },

    { heading: "Drawing methods" },
    {
      table: [
        ["Method or property", "What it does"],
        ["`fillStyle`", "The colour used to fill"],
        ["`strokeStyle`", "The colour used for outlines"],
        ["`lineWidth`", "The thickness of outlines"],
        ["`fillRect()`, `strokeRect()`", "A filled or an outlined rectangle"],
        ["`clearRect()`", "Erases a rectangle"],
        ["`beginPath()`", "Starts a new shape"],
        ["`moveTo()`, `lineTo()`", "Move the pen, or draw a line to a point"],
        ["`arc()`", "A circle or part of one"],
        ["`fill()`, `stroke()`", "Paint the inside or the outline of the path"],
        ["`font`, `fillText()`", "Choose a font and write words"],
        ["`drawImage()`", "Puts a picture on the canvas"],
      ],
    },

    { heading: "Canvas or SVG" },
    {
      table: [
        ["Question", "Canvas", "SVG"],
        ["How do you draw?", "With JavaScript", "With tags"],
        ["When made bigger", "Can look blurry", "Stays sharp"],
        ["Click on one shape", "You must work out which one", "Each shape has its own events"],
        ["Thousands of moving items", "Handles them well", "Can become slow"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Running the script before the canvas exists. Put the `<script>` after the `<canvas>`.",
        "Setting the size only with CSS. That stretches the drawing, so set `width` and `height` on the tag.",
        "Forgetting `beginPath()`. Old shapes are painted again with the new colour.",
        "Building a path and never calling `fill()` or `stroke()`. Nothing appears.",
        "Giving no text for people who cannot see the drawing. Add an `aria-label` with `role=\"img\"`.",
      ],
    },
    { note: "Changing the `width` or `height` of a canvas also wipes everything on it." },
  ],
  code: `<canvas id="board" width="280" height="150" role="img" aria-label="A drawing board"
  style="border: 1px solid gray"></canvas>
<p>Click on the board to add dots.</p>

<script>
  const canvas = document.getElementById("board");
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "skyblue";
  ctx.fillRect(0, 0, 280, 100);
  ctx.fillStyle = "seagreen";
  ctx.fillRect(0, 100, 280, 50);
  ctx.fillStyle = "black";
  ctx.fillText("My canvas", 10, 20);

  canvas.addEventListener("click", (event) => {
    ctx.beginPath();
    ctx.arc(event.offsetX, event.offsetY, 8, 0, Math.PI * 2);
    ctx.fillStyle = "orange";
    ctx.fill();
  });
</script>`,
  quiz: [
    ask("What do you need to draw on a `<canvas>`?", ["Only CSS", "JavaScript", "An image file"], 1, "The tag is empty until a script draws on it."),
    ask("What does `fillRect(10, 20, 50, 30)` use `10` and `20` for?", ["The top left corner", "The width and height", "The colour"], 0, "The first two numbers are `x` and `y`."),
    ask("Which call starts a new shape?", ["`clearRect()`", "`fill()`", "`beginPath()`"], 2, "`beginPath()` forgets the old path before you draw the next one."),
    ask("How do you move a shape that is already on the canvas?", ["Change its `x` attribute", "Clear and draw it again", "Drag its tag"], 1, "The canvas keeps only pixels, not shapes."),
  ],
};

export default lesson;

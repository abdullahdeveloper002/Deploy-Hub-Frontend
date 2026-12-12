import { ask } from "@/content/ask";

const lesson = {
  id: "viewport",
  title: "Pages for every screen",
  minutes: 6,
  body: [
    { definition: "The viewport is the area of the page you can see on the screen. The viewport meta tag tells the browser how wide that area should be for your page." },
    "Phones are narrow. Without a viewport tag, a phone lays the page out as if the screen were wide and then shrinks it, so the text looks tiny.",
    "A page that works well on every screen size is called responsive. The viewport tag is the first step.",

    {
      compare: [
        {
          title: "Without the viewport tag",
          tone: "bad",
          lines: [
            "The phone lays the page out as if the screen were wide",
            "Then it shrinks the page to fit",
            "The text looks tiny"
          ]
        },
        {
          title: "With the viewport tag",
          tone: "good",
          lines: [
            "The page width is the phone width",
            "Text keeps a readable size",
            "Your media queries work as planned"
          ]
        }
      ],
      caption: "One `<meta>` tag makes the difference on a phone."
    },

    { heading: "Syntax" },
    { syntax: "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">" },
    {
      table: [
        ["Part", "What it means"],
        ["`name=\"viewport\"`", "Says this setting is about the viewport"],
        ["`content`", "The settings, separated by commas"],
        ["`width=device-width`", "Make the page as wide as the device screen"],
        ["`initial-scale=1`", "Start at normal zoom"],
      ],
    },

    { heading: "When to use it" },
    {
      list: [
        "Put the tag in the head of every page.",
        "Add flexible CSS as well. The tag alone does not make wide content fit.",
      ],
    },

    { heading: "Examples" },
    "This rule stops a large picture from being wider than the box around it. `height: auto` keeps its shape.",
    {
      code: `<style>
  img { max-width: 100%; height: auto; }
</style>
<img src="mountain.jpg" alt="A mountain" width="1200" height="800">`,
    },
    "This box is never wider than `30rem`, and becomes narrower on a small screen. `box-sizing: border-box` keeps the padding inside that width.",
    {
      code: `<style>
  .card { max-width: 30rem; padding: 1rem; box-sizing: border-box; }
</style>
<div class="card">Fits any screen.</div>`,
    },
    "A media query uses a rule only on some screens. Here the text gets smaller on narrow screens.",
    {
      code: `<style>
  h1 { font-size: 2.5rem; }
  @media (max-width: 600px) {
    h1 { font-size: 1.6rem; }
  }
</style>
<h1>Welcome</h1>`,
    },

    { heading: "Tools for every screen" },
    {
      table: [
        ["Tool", "What it does"],
        ["Viewport tag", "Matches the page width to the device"],
        ["`max-width: 100%`", "Lets pictures shrink to fit"],
        ["`box-sizing: border-box`", "Counts padding and border inside the width"],
        ["`%` and `rem`", "Sizes that adapt better than fixed pixels"],
        ["`@media`", "Different CSS for different screen widths"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Leaving out the viewport tag, so media queries do not act as expected on phones.",
        "Giving a box a fixed width such as `800px`. It sticks out on a phone.",
        "Adding `user-scalable=no` or `maximum-scale=1`. People who need to zoom may not be able to.",
        "Testing only on a large screen.",
      ],
    },
    { note: "Make your browser window narrow, or use the device view in the browser's developer tools, to test your page." },
  ],
  code: `<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  .box { max-width: 100%; width: 30rem; background: #e8f1ec; padding: 1rem; box-sizing: border-box; }
</style>
<div class="box">I shrink when the window is narrow.</div>`,
  quiz: [
    ask("What does the viewport tag do?", ["Fits the page to the device width", "Adds a border"], 0, "It stops phones from zooming out."),
    ask("Which rule stops images overflowing?", ["`max-width: 100%`", "`width: 2000px`"], 0, "The image can shrink but not grow past its box."),
    ask("What does `width=device-width` mean?", ["The page is always 600px wide", "The page is as wide as the device screen", "The images are full size"], 1, "The page then matches the screen it is on."),
    ask("Why avoid `user-scalable=no`?", ["It makes images blurry", "It slows the page down", "It stops people from zooming"], 2, "Some people need to zoom in to read."),
  ],
};

export default lesson;

import { ask } from "@/content/ask";

const lesson = {
  id: "viewport",
  title: "Pages for every screen",
  minutes: 4,
  body: [
    "Phones are narrow. Without a viewport tag, a phone shows a tiny copy of the desktop page.",
    "Add this line in the head: `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">`.",
    { list: [
        "Give images `max-width: 100%` so they never stick out",
        "Avoid fixed widths in pixels",
    ] },
  ],
  code: `<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  .box { max-width: 100%; width: 30rem; background: #e8f1ec; padding: 1rem; }
</style>
<div class="box">I shrink when the window is narrow.</div>`,
  quiz: [
    ask("What does the viewport tag do?", ["Fits the page to the device width", "Adds a border"], 0, "It stops phones from zooming out."),
    ask("Which rule stops images overflowing?", ["`max-width: 100%`", "`width: 2000px`"], 0, "The image can shrink but not grow past its box."),
  ],
};

export default lesson;

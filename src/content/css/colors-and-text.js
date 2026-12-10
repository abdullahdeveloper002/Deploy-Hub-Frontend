import { ask } from "@/content/ask";

const lesson = {
  id: "colors-and-text",
  title: "Colours and text",
  minutes: 4,
  body: [
    "Colours can be names (`tomato`), hex codes (`#c2410c`) or functions such as `rgb()` and `hsl()`.",
    "For text, the properties you will use most are `font-size`, `font-weight`, `line-height` and `text-align`.",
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
  ],
};

export default lesson;

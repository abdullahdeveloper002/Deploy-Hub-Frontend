import { ask } from "@/content/ask";

const lesson = {
  id: "sizing",
  title: "Width, height and overflow",
  minutes: 4,
  body: [
    "`width` and `height` set a box's size. `max-width` and `min-height` set limits that adapt better.",
    "When content does not fit, `overflow` decides what happens: `visible`, `hidden` or `auto` (adds a scrollbar).",
    { note: "`box-sizing: border-box` makes width include padding and border." },
  ],
  code: `<style>
  * { box-sizing: border-box; }
  .box { width: 100%; max-width: 260px; height: 70px; border: 2px solid #2f6b4f; padding: 8px; overflow: auto; }
</style>

<div class="box">This box has a fixed height. Add more text here and it will scroll instead of growing. More and more words until it overflows.</div>`,
  quiz: [
    ask("Which `overflow` value adds a scrollbar when needed?", ["`auto`", "`visible`"], 0, "`visible` lets content spill out."),
    ask("Why use `max-width`?", ["The box can still shrink", "It makes it taller"], 0, "It caps the size without forcing it."),
  ],
};

export default lesson;

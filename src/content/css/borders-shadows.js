import { ask } from "@/content/ask";

const lesson = {
  id: "borders-shadows",
  title: "Borders and shadows",
  minutes: 4,
  body: [
    "`border` draws a line around a box: width, style and colour. `border-radius` rounds the corners.",
    "`box-shadow` adds a shadow: sideways, down, blur and colour.",
  ],
  code: `<style>
  .card {
    border: 2px solid #2f6b4f;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgb(0 0 0 / 0.15);
    padding: 16px;
    margin-bottom: 12px;
  }
  .dashed { border: 2px dashed gray; padding: 16px; }
</style>

<div class="card">A rounded card</div>
<div class="dashed">A dashed box</div>`,
  quiz: [
    ask("What rounds the corners?", ["`border-radius`", "`border-style`"], 0, "A bigger radius gives a rounder corner."),
    ask("Which value makes a dotted line of dashes?", ["`solid`", "`dashed`"], 1, "`border-style` can be `solid`, `dashed`, `dotted` and more."),
  ],
};

export default lesson;

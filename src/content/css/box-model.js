import { ask } from "@/content/ask";

const lesson = {
  id: "box-model",
  title: "The box model",
  minutes: 5,
  body: [
    "Every element is a box made of four layers, from the inside out: content, `padding`, `border` and `margin`.",
    "`padding` is space inside the border. `margin` is space outside it. With `box-sizing: border-box`, the width you set includes padding and border, which is almost always what you want.",
  ],
  code: `<style>
  * { box-sizing: border-box; }
  .box {
    width: 220px;
    padding: 20px;
    border: 4px solid darkorange;
    margin: 30px;
    background: #fff3e6;
    border-radius: 10px;
  }
</style>

<div class="box">I am a box.</div>
<div class="box">So am I.</div>`,
  quiz: [
    ask("Which is space inside the border?", ["`margin`", "`padding`", "`outline`"], 1, "Padding is inside, `margin` is outside."),
    ask("What does `border-box` do?", ["Width includes padding and border", "Adds a border", "Removes margin"], 0, "The box stays the width you asked for."),
  ],
};

export default lesson;

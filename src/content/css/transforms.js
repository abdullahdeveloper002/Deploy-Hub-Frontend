import { ask } from "@/content/ask";

const lesson = {
  id: "transforms",
  title: "Transforms",
  minutes: 4,
  body: [
    "`transform` moves, turns or resizes a box without moving its neighbours.",
    { list: [
        "`translate(20px, 0)` move",
        "`rotate(10deg)` turn",
        "`scale(1.2)` grow",
        "`skew(10deg)` slant",
    ] },
  ],
  code: `<style>
  div { display: inline-block; margin: 24px; padding: 16px; background: #e8f1ec; }
  .a { transform: rotate(-8deg); }
  .b { transform: scale(1.25); }
  .c { transform: translateY(16px); }
</style>

<div class="a">rotate</div>
<div class="b">scale</div>
<div class="c">translate</div>`,
  quiz: [
    ask("Which makes a box bigger?", ["`scale`", "`rotate`"], 0, "`scale(1.2)` is 20% bigger."),
    ask("Do transforms push other elements away?", ["No", "Yes"], 0, "The space in the layout stays the same."),
  ],
};

export default lesson;

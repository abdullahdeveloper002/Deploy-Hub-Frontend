import { ask } from "@/content/ask";

const lesson = {
  id: "position",
  title: "Position",
  minutes: 5,
  body: [
    "`position` moves a box out of the normal flow.",
    { table: [
        ["Value", "Placed"],
        ["`static`", "Normally (the default)"],
        ["`relative`", "Nudged from its normal spot"],
        ["`absolute`", "Inside the nearest positioned parent"],
        ["`fixed`", "Against the window"],
        ["`sticky`", "Scrolls, then sticks"],
    ] },
    "`z-index` decides which box is on top.",
  ],
  code: `<style>
  .parent { position: relative; height: 120px; background: #f1f4f2; }
  .badge { position: absolute; top: 8px; right: 8px; background: #2f6b4f; color: white; padding: 4px 8px; }
</style>

<div class="parent">
  A card
  <span class="badge">New</span>
</div>`,
  quiz: [
    ask("An absolute box is placed inside...", ["the nearest positioned parent", "always the window"], 0, "Give the parent `position: relative`."),
    ask("Which stays put while scrolling?", ["`fixed`", "`static`"], 0, "`fixed` is measured from the window."),
  ],
};

export default lesson;

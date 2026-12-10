import { ask } from "@/content/ask";

const lesson = {
  id: "backgrounds",
  title: "Backgrounds",
  minutes: 4,
  body: [
    "`background-color` fills a box. `background-image` puts a picture behind the content.",
    { list: [
        "`background-size: cover` fills the box, cropping if needed",
        "`background-position: center` keeps the middle in view",
        "`background-repeat: no-repeat` shows it once",
    ] },
  ],
  code: `<style>
  .panel { background-color: #1f3d2e; color: white; padding: 32px; }
  .dots {
    height: 90px;
    background-color: #f1f4f2;
    background-image: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16'><circle cx='8' cy='8' r='3' fill='%232f6b4f'/></svg>");
  }
</style>

<div class="panel">A solid colour</div>
<div class="dots"></div>`,
  quiz: [
    ask("Which value fills the whole box with a picture?", ["`cover`", "`contain`"], 0, "`contain` shows the whole picture, maybe leaving gaps."),
    ask("What stops a picture repeating?", ["`background-size: none`", "`background-repeat: no-repeat`"], 1, "Pictures tile by default."),
  ],
};

export default lesson;

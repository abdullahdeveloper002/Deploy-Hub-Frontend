import { ask } from "@/content/ask";

const lesson = {
  id: "flexbox",
  title: "Flexbox",
  minutes: 6,
  body: [
    "Flexbox lays items out in one direction: a row or a column. Set `display: flex` on the parent.",
    { list: [
        "`justify-content` places items along the row",
        "`align-items` places them across it",
        "`gap` puts space between them",
        "`flex: 1` lets an item take the free space",
    ] },
  ],
  code: `<style>
  .bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    padding: 12px;
    background: #fff3e6;
    font-family: system-ui, sans-serif;
  }
  button { padding: 8px 14px; }
</style>

<div class="bar">
  <strong>Logo</strong>
  <span>Home · Courses · About</span>
  <button>Sign up</button>
</div>`,
  quiz: [
    ask("What goes on the parent to use Flexbox?", ["`display: flex`", "`flex: parent`", "`position: flex`"], 0, "The parent becomes a flex container."),
    ask("Which property adds space between items?", ["`spacing`", "`gap`", "`between`"], 1, "`gap` works in Flexbox and Grid."),
  ],
};

export default lesson;

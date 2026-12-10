import { ask } from "@/content/ask";

const lesson = {
  id: "variables",
  title: "CSS variables",
  minutes: 4,
  body: [
    "A variable stores a value so you can reuse it. Its name starts with `--`, and `var()` reads it.",
    "Change the value in one place and everything using it follows. This is how light and dark themes are made.",
  ],
  code: `<style>
  :root { --brand: #2f6b4f; --space: 12px; }
  h2 { color: var(--brand); }
  button { background: var(--brand); color: white; border: 0; padding: var(--space); }
  .warm { --brand: #8a3b12; }
</style>

<h2>Green section</h2>
<button>Button</button>
<div class="warm">
  <h2>Warm section</h2>
  <button>Button</button>
</div>`,
  quiz: [
    ask("How do you read a variable?", ["`var(--brand)`", "`$brand`"], 0, "`$` is used by other tools, not by CSS."),
    ask("Where are global variables often set?", ["`:root`", "`body::after`"], 0, "`:root` is the top of the page."),
  ],
};

export default lesson;

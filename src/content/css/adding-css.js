import { ask } from "@/content/ask";

const lesson = {
  id: "adding-css",
  title: "Adding CSS",
  minutes: 4,
  body: [
    "A CSS rule has a selector and declarations: `p { color: green; }`.",
    "You can add CSS inline with the `style` attribute, inside a `<style>` block, or in a separate `.css` file linked from the head.",
    { note: "When two rules are equally strong, the one written last wins." },
  ],
  code: `<style>
  /* This is a CSS comment */
  p { color: #2f6b4f; }
  p { font-weight: bold; }
</style>

<p>I am green and bold.</p>
<p style="color: #8a3b12">My inline style wins.</p>`,
  quiz: [
    ask("Which part chooses the elements?", ["The selector", "The value"], 0, "The selector comes before the braces."),
    ask("How is a CSS comment written?", ["`// like this`", "`/* like this */`"], 1, "CSS only has the `/* */` form."),
  ],
};

export default lesson;

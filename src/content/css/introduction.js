import { ask } from "@/content/ask";

const lesson = {
  id: "introduction",
  title: "Introduction to CSS",
  minutes: 4,
  body: [
    "CSS (Cascading Style Sheets) sets how HTML looks. A rule has a selector that picks elements, then properties and values inside curly braces.",
    { note: "In these examples the CSS lives in a `<style>` tag. Real sites usually keep it in a `.css` file." },
  ],
  code: `<style>
  h1 {
    color: darkorange;
    font-family: system-ui, sans-serif;
  }
  p {
    font-size: 18px;
  }
</style>

<h1>Styled heading</h1>
<p>Try changing the colour above.</p>`,
  quiz: [
    ask("What does a selector do?", ["Picks which elements to style", "Saves the file", "Adds new HTML"], 0, "h1 { ... } picks every h1."),
    ask("Which is a CSS declaration?", ["color = red", "color: red;", "<color>red</color>"], 1, "Property, colon, value, semicolon."),
  ],
};

export default lesson;

import { ask } from "@/content/ask";

const lesson = {
  id: "introduction",
  title: "Introduction to CSS",
  minutes: 6,
  body: [
    "CSS stands for Cascading Style Sheets. HTML says what is on a page, and CSS says how it looks: colours, fonts, spacing and layout.",
    "The same HTML can look completely different with different CSS. You can change the look of a whole website by editing one CSS file.",

    { heading: "How a rule is written" },
    "CSS is a list of rules. Each rule picks some elements and says how they should look.",
    { code: "h1 {\n  color: darkorange;\n  font-size: 32px;\n}" },
    { table: [
        ["Part", "Example", "What it means"],
        ["Selector", "`h1`", "Which elements to style"],
        ["Property", "`color`", "What you want to change"],
        ["Value", "`darkorange`", "What to change it to"],
        ["Declaration", "`color: darkorange;`", "One property with its value"],
    ] },
    "Declarations go inside curly braces `{ }`. Put a colon between the property and the value, and a semicolon at the end.",

    { heading: "Where to write CSS" },
    { list: [
        "In a separate `.css` file. Best for real websites, because many pages can share it.",
        "Inside a `<style>` tag in the page. Good for practice, and what these examples use.",
        "In a `style` attribute on one element. Use it rarely, because it is hard to change later.",
    ] },
    "A separate file is connected with this line inside `<head>`:",
    { code: "<link rel=\"stylesheet\" href=\"style.css\">" },

    { heading: "Why is it called cascading?" },
    "Sometimes two rules style the same element, and the browser has to choose. The more exact selector wins. If both are equally exact, the rule written later wins. This way of choosing is called the cascade.",

    { heading: "Common mistakes" },
    { list: [
        "Missing a semicolon, which can break the next line.",
        "Writing `color = red` instead of `color: red;`.",
        "Forgetting the closing `}`.",
    ] },
    { note: "Below, change `darkorange` to `blue` and press Run." },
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
    ask("What does a selector do?", ["Picks which elements to style", "Saves the file", "Adds new HTML"], 0, "`h1 { ... }` picks every `h1`."),
    ask("Which is a CSS declaration?", ["`color = red`", "`color: red;`", "`<color>red</color>`"], 1, "Property, colon, value, semicolon."),
  ],
};

export default lesson;

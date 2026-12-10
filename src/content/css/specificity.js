import { ask } from "@/content/ask";

const lesson = {
  id: "specificity",
  title: "Which rule wins",
  minutes: 5,
  body: [
    "When two rules set the same property, the more specific selector wins.",
    { table: [
        ["Selector", "Strength"],
        ["element, like `p`", "Weakest"],
        ["class, like `.note`", "Stronger"],
        ["id, like `#main`", "Stronger still"],
        ["`style` attribute", "Strongest"],
    ] },
    { note: "Avoid `!important`. It beats everything and makes bugs hard to find." },
  ],
  code: `<style>
  #special { color: #8a3b12; }
  .note { color: #2f6b4f; }
  p { color: gray; }
</style>

<p>Only an element rule</p>
<p class="note">A class beats the element</p>
<p class="note" id="special">An id beats the class</p>`,
  quiz: [
    ask("Which is strongest?", ["`.menu`", "`#menu`"], 1, "An id outranks a class."),
    ask("Two equal selectors: which wins?", ["The later one", "The earlier one"], 0, "Order decides a tie."),
  ],
};

export default lesson;

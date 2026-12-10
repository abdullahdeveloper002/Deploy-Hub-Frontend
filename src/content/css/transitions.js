import { ask } from "@/content/ask";

const lesson = {
  id: "transitions",
  title: "Transitions",
  minutes: 4,
  body: [
    "A transition makes a change happen smoothly instead of at once.",
    "`transition: background-color 0.3s ease;` names the property, how long, and the speed curve.",
  ],
  code: `<style>
  .box {
    width: 120px; padding: 20px; background: #2f6b4f; color: white;
    transition: width 0.4s ease, background-color 0.4s ease;
  }
  .box:hover { width: 220px; background: #24553e; }
</style>

<div class="box">Hover me</div>`,
  quiz: [
    ask("What does a transition need to run?", ["A change in a value", "A video"], 0, "For example on hover."),
    ask("In \"width 0.4s\", what is 0.4s?", ["The delay before the page loads", "How long the change takes"], 1, "It is the duration."),
  ],
};

export default lesson;

import { ask } from "@/content/ask";

const lesson = {
  id: "animations",
  title: "Animations",
  minutes: 5,
  body: [
    "An animation runs by itself. Describe the steps with `@keyframes`, then apply them with `animation`.",
    { note: "Respect people who prefer less movement with `prefers-reduced-motion`." },
  ],
  code: `<style>
  @keyframes pulse {
    50% { transform: scale(1.3); }
  }
  .dot {
    width: 48px; height: 48px; margin: 24px; border-radius: 50%;
    background: #2f6b4f;
    animation: pulse 1.2s ease-in-out infinite;
  }
  @media (prefers-reduced-motion: reduce) { .dot { animation: none; } }
</style>

<div class="dot"></div>`,
  quiz: [
    ask("What defines the animation steps?", ["`@keyframes`", "`@media`"], 0, "`@media` is for conditions like screen width."),
    ask("What does `infinite` mean?", ["Very slow", "Repeats forever"], 1, "It never stops."),
  ],
};

export default lesson;

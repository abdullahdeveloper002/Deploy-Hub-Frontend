import { ask } from "@/content/ask";

const lesson = {
  id: "animations",
  title: "Animations",
  minutes: 11,
  body: [
    { definition: "A CSS animation changes properties through a series of steps over time, and can start and repeat by itself." },
    "An animation runs by itself. Describe the steps with `@keyframes`, then apply them with `animation`.",
    "A transition needs a change, such as a hover, and goes from one state to another. An animation can start when the page loads and have many steps.",

    { heading: "Syntax" },
    { syntax: "@keyframes name {\n  from { property: value; }\n  to { property: value; }\n}\n\nselector {\n  animation: name duration timing-function delay count direction fill-mode;\n}" },
    { table: [
        ["Part", "What it means"],
        ["`name`", "Your name for the animation. Both places must match"],
        ["`from`, `to`", "The first and last step. Percentages such as `50%` add more"],
        ["`duration`", "Time for one run, such as `1s`. Required to see anything"],
        ["`count`", "How many times it runs, or `infinite`"],
        ["Other parts", "Optional. Leave them out to use the defaults"],
    ] },

    { heading: "When to use animations" },
    { list: [
        "To show that something is loading.",
        "To bring content into view when a page opens.",
        "To draw attention to a new message.",
        "For gentle decoration. Too much movement is tiring.",
    ] },

    { heading: "Examples" },
    "The box fades in and rises into place once, when it first appears.",
    { code: "@keyframes appear {\n  from { opacity: 0; transform: translateY(12px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n\n.box { animation: appear 0.5s ease-out; }" },
    "A loading ring turns at a steady speed for ever.",
    { code: "@keyframes spin {\n  to { transform: rotate(360deg); }\n}\n\n.spinner {\n  width: 32px;\n  height: 32px;\n  border: 4px solid #ccd5cf;\n  border-top-color: #2f6b4f;\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}" },
    "`alternate` runs forwards, then backwards, so the dot moves smoothly from side to side.",
    { code: "@keyframes slide {\n  to { transform: translateX(120px); }\n}\n\n.dot { animation: slide 1s ease-in-out infinite alternate; }" },

    { heading: "Steps in percentages" },
    "`from` and `to` are the start and the end. Percentages let you add steps in between: `50%` is what the element looks like when half of the time has passed. A step can change several properties.",
    { code: "@keyframes grow {\n  0%   { width: 20px; }\n  50%  { width: 80px; }\n  100% { width: 200px; }\n}\n\n.bar {\n  height: 8px;\n  background: #2f6b4f;\n  animation: grow 4s linear forwards;\n}" },
    { chart: { x: ["0%", "25%", "50%", "75%", "100%"], series: [["width", [20, 50, 80, 140, 200]]], xLabel: "Time passed", yLabel: "Width in px" }, caption: "The width during the grow animation above, with linear timing." },

    { heading: "The animation shorthand" },
    "The shorthand can hold all the settings at once. The first time value is the duration and the second is the delay.",
    { code: ".box {\n  animation: grow 6s linear 1s infinite reverse;\n}" },
    { table: [
        ["Part", "Property it sets"],
        ["`grow`", "`animation-name`"],
        ["`6s`", "`animation-duration`"],
        ["`linear`", "`animation-timing-function`"],
        ["`1s`", "`animation-delay`"],
        ["`infinite`", "`animation-iteration-count`"],
        ["`reverse`", "`animation-direction`"],
    ] },
    { heading: "Animation properties" },
    { table: [
        ["Property", "Values", "What it does"],
        ["`animation-name`", "A keyframes name", "Chooses the steps"],
        ["`animation-duration`", "`2s`, `500ms`", "Time for one run"],
        ["`animation-timing-function`", "`ease`, `linear`, `ease-in-out`", "Speed between each pair of steps"],
        ["`animation-delay`", "`1s`", "Wait before starting"],
        ["`animation-iteration-count`", "`1`, `3`, `infinite`", "Number of runs. The default is 1"],
        ["`animation-direction`", "`normal`, `reverse`, `alternate`", "Which way it plays"],
        ["`animation-fill-mode`", "`none`, `forwards`, `backwards`, `both`", "Styles before the start and after the end"],
        ["`animation-play-state`", "`running`, `paused`", "Pauses or resumes"],
    ] },
    "If a keyframe at the start or end is missing, the element's own style is used there. The playground only describes `50%`.",

    { heading: "Common mistakes" },
    { list: [
        "Leaving out the duration. It is then `0s` and you see no movement.",
        "Spelling the name differently in `@keyframes` and `animation`.",
        "Expecting the last step to stay. Add `forwards` to keep it.",
        "Making things flash quickly. More than three flashes a second can cause seizures in some people.",
    ] },
    { heading: "Practice" },
    { list: [
        "Make a thin progress bar at the top of a page that fills up with `@keyframes`.",
        "Compare it with the progress bar from the transitions lesson. Which one starts by itself?",
        "Make a picture or a coloured square rotate without stopping.",
        "Make a slider with 3 pictures using only CSS: put them side by side in a strip, hide the overflow and move the strip with `@keyframes`.",
    ] },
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
    ask("What does `animation-fill-mode: forwards` do?", ["Plays the animation faster", "Keeps the styles of the last step after it ends", "Repeats it for ever"], 1, "Without it, the element returns to its own styles."),
    ask("Which value plays forwards and then backwards when repeating?", ["`alternate`", "`reverse`", "`linear`"], 0, "`reverse` only plays backwards."),
  ],
};

export default lesson;

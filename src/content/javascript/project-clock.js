import { ask } from "@/content/ask";

const lesson = {
  id: "project-clock",
  title: "Project: Digital clock",
  minutes: 12,
  kind: "web",
  body: [
    { definition: "A digital clock is a page that shows the current time and updates it every second." },
    "It joins three things: the `Date` object, `setInterval` and changing the text of an element.",
    { flow: ["Every second", "new Date()", "Format the parts", "Show them"], caption: "One turn of the clock" },

    { heading: "Syntax" },
    { syntax: "const now = new Date();\nnow.getHours();\nnow.getMinutes();\nnow.getSeconds();\n\nString(value).padStart(2, \"0\");" },
    {
      table: [
        ["Part", "What it means"],
        ["`new Date()`", "The current date and time"],
        ["`getHours()`", "0 to 23"],
        ["`getMinutes()`, `getSeconds()`", "0 to 59"],
        ["`padStart(2, \"0\")`", "Puts a zero in front of a single digit"],
      ],
    },

    { heading: "Plan" },
    {
      list: [
        "Write a function that turns a date into `hh:mm:ss`.",
        "Put the result into an element.",
        "Call the function once, then every 1000 milliseconds.",
      ],
    },

    { heading: "The logic first" },
    "A fixed date makes the function easy to test.",
    {
      code: `const two = (n) => String(n).padStart(2, "0");

function format(date) {
  return [date.getHours(), date.getMinutes(), date.getSeconds()].map(two).join(":");
}

console.log(format(new Date(2026, 0, 1, 9, 5, 7)));`,
      output: "09:05:07",
    },

    { heading: "Make it better" },
    {
      list: [
        "Show the date under the time with `toDateString()`.",
        "Add a button that switches between a 12-hour and a 24-hour clock.",
        "Change the background in the evening.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Creating the date once, outside the function. The clock then never moves.",
        "Forgetting to call the function before the interval, so the page is empty for a second.",
        "Adding 1 to a counter each second instead of asking for the real time. It slowly drifts.",
      ],
    },
    { note: "Digits of equal width stop the clock from jumping. The CSS `font-variant-numeric: tabular-nums` or a monospace font does this." },
  ],
  code: `<style>
  .clock {
    width: max-content;
    margin: auto;
    padding: 16px 28px;
    border-radius: 12px;
    background: #14211a;
    color: #7ee2a8;
    text-align: center;
    font-family: monospace;
  }
  #time { font-size: 40px; }
</style>

<div class="clock">
  <div id="time"></div>
  <div id="date"></div>
</div>

<script>
  const two = (n) => String(n).padStart(2, "0");

  function tick() {
    const now = new Date();
    const parts = [now.getHours(), now.getMinutes(), now.getSeconds()];
    document.querySelector("#time").textContent = parts.map(two).join(":");
    document.querySelector("#date").textContent = now.toDateString();
  }

  tick();
  setInterval(tick, 1000);
</script>`,
  quiz: [
    ask("Which function updates the clock again and again?", ["`setTimeout`", "`setInterval`", "`Date`"], 1, "`setTimeout` would run only once."),
    ask("What does `String(7).padStart(2, \"0\")` give?", ["`\"07\"`", "`\"70\"`", "`7`"], 0, "The zero is added at the start."),
    ask("What does `getHours()` give at 3 in the afternoon?", ["`3`", "`\"3pm\"`", "`15`"], 2, "It counts hours from 0 to 23."),
    ask("Why create `new Date()` inside the function?", ["To get the current time on every call", "To make the code shorter", "To stop the interval"], 0, "A date object does not update itself."),
  ],
};

export default lesson;

import { ask } from "@/content/ask";

const lesson = {
  id: "project-alarm",
  title: "Project: Alarm clock",
  minutes: 18,
  kind: "web",
  body: [
    { definition: "An alarm clock shows the time and plays a sound when it reaches the time you chose." },
    "It builds on the digital clock: the same timer checks every second whether it is time to ring.",
    { flow: ["Choose a time", "Check every second", "Times match?", "Play the sound"], caption: "What the alarm does" },

    { heading: "Syntax" },
    "With a sound file of your own, playing it takes two lines. The browser allows sound only after the visitor has clicked something.",
    { syntax: "const sound = new Audio(\"alarm.mp3\");\nsound.play();" },
    {
      table: [
        ["Part", "What it means"],
        ["`new Audio(address)`", "Loads a sound file"],
        ["`play()`", "Starts it. It gives back a promise"],
        ["`<input type=\"time\">`", "A box for choosing a time, as `hh:mm`"],
      ],
    },

    { heading: "Plan" },
    {
      list: [
        "Show the current time every second.",
        "Let the visitor choose a time and press Set.",
        "Compare the hours and minutes with the chosen time.",
        "Ring once, then switch the alarm off.",
      ],
    },

    { heading: "The logic first" },
    "The time input gives a string, so turn the current time into the same shape.",
    {
      code: `const two = (n) => String(n).padStart(2, "0");
const hourMinute = (date) => two(date.getHours()) + ":" + two(date.getMinutes());

const alarm = "07:30";

console.log(hourMinute(new Date(2026, 0, 1, 7, 29)) === alarm);
console.log(hourMinute(new Date(2026, 0, 1, 7, 30)) === alarm);`,
      output: "false\ntrue",
    },

    { heading: "Make it better" },
    {
      list: [
        "Add a Stop button and a Snooze button.",
        "Keep several alarms in an array.",
        "Remember the alarms with local storage.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Not switching the alarm off after it rings. It then rings every second for a whole minute.",
        "Comparing `7:5` with `07:05`. Pad both with zeros.",
        "Playing sound before the visitor has clicked. The browser blocks it.",
      ],
    },
    { note: "The editor has no sound files, so it makes a beep with the browser's `AudioContext`. In your own project you can use `new Audio` with an mp3 file." },
  ],
  code: `<h2 id="now"></h2>
<input id="time" type="time">
<button id="set">Set alarm</button>
<button id="test">Test sound</button>
<p id="status">No alarm set.</p>

<script>
  const two = (n) => String(n).padStart(2, "0");
  const status = document.querySelector("#status");
  let alarm = "";
  let audio;

  // Sound may only start after a click, so create it then
  function unlock() {
    audio ??= new AudioContext();
    audio.resume();
  }

  function beep() {
    for (let i = 0; i < 4; i++) {
      const tone = audio.createOscillator();
      tone.frequency.value = 880;
      tone.connect(audio.destination);
      tone.start(audio.currentTime + i * 0.4);
      tone.stop(audio.currentTime + i * 0.4 + 0.2);
    }
  }

  function tick() {
    const now = new Date();
    const hm = two(now.getHours()) + ":" + two(now.getMinutes());
    document.querySelector("#now").textContent = hm + ":" + two(now.getSeconds());

    if (alarm && hm === alarm) {
      alarm = "";
      status.textContent = "Wake up!";
      beep();
    }
  }

  document.querySelector("#set").addEventListener("click", () => {
    unlock();
    alarm = document.querySelector("#time").value;
    status.textContent = alarm ? "Alarm set for " + alarm : "Choose a time first.";
  });

  document.querySelector("#test").addEventListener("click", () => {
    unlock();
    beep();
  });

  tick();
  setInterval(tick, 1000);
</script>`,
  quiz: [
    ask("What does `<input type=\"time\">` give as its value?", ["A `Date` object", "A string such as `\"07:30\"`", "A number of seconds"], 1, "Compare it with a string of the same shape."),
    ask("Why set `alarm = \"\"` after it rings?", ["So it does not ring again every second", "To stop the clock", "To delete the page"], 0, "The time still matches for the rest of the minute."),
    ask("When may a page start playing sound?", ["At any time", "Never", "After the visitor has interacted with it"], 2, "Browsers block sound that starts by itself."),
    ask("Which creates a sound from a file?", ["`new Sound(file)`", "`new Audio(file)`", "`Audio.open(file)`"], 1, "Then call `play()` on it."),
  ],
};

export default lesson;

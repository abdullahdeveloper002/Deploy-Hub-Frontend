import { ask } from "@/content/ask";

const lesson = {
  id: "project-guess-number",
  title: "Project: Guess the number",
  minutes: 15,
  kind: "web",
  body: [
    { definition: "A project is a small complete program that uses several things you have learned together. In this one, the computer picks a number from 1 to 100 and you try to find it." },
    "After each guess the game says whether your number is too high or too low. It stops when you are right. Your score is 100 minus the number of guesses.",
    { flow: ["Pick a secret number", "Read a guess", "Compare", "Higher, lower or correct"], caption: "The game repeats the last three steps until the guess is correct" },

    { heading: "Syntax" },
    "This line is the key to random whole numbers.",
    { syntax: "const secret = Math.floor(Math.random() * 100) + 1;" },
    {
      table: [
        ["Part", "What it means"],
        ["`Math.random()`", "A decimal from 0 up to, but not including, 1"],
        ["`* 100`", "Now from 0 up to, but not including, 100"],
        ["`Math.floor`", "Cuts off the decimals: 0 to 99"],
        ["`+ 1`", "Moves the range to 1 to 100"],
      ],
    },

    { heading: "Plan" },
    {
      list: [
        "Create the secret number and a counter for guesses.",
        "Read the guess from a form and turn it into a number.",
        "Add 1 to the counter and compare.",
        "When the guess is correct, show the score and lock the form.",
      ],
    },

    { heading: "The logic first" },
    "Write the comparison as a function and test it before you build the page.",
    {
      code: `function check(guess, secret) {
  if (guess === secret) return "Correct";
  return guess > secret ? "Too high" : "Too low";
}

console.log(check(50, 37));
console.log(check(25, 37));
console.log(check(37, 37));`,
      output: "Too high\nToo low\nCorrect",
    },
    "A smart player guesses the middle of the range each time. That halves what is left, so 7 guesses are always enough.",
    { bars: [["One number at a time", 100], ["Guess the middle", 7]], unit: "guesses", caption: "The most guesses you can need for 1 to 100" },

    { heading: "Make it better" },
    {
      list: [
        "Add a button to start a new game.",
        "Show the list of earlier guesses.",
        "Keep the best score with local storage.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Comparing the text of the input with `===`. Convert it with `Number()` first.",
        "Picking a new secret number inside the submit handler, so it changes on every guess.",
        "Using `Math.round` for the random number. The ends of the range then come up less often.",
      ],
    },
    { note: "Build in small steps: first print the secret number and get one guess working, then hide it and add the rest." },
  ],
  code: `<h3>Guess the number (1 to 100)</h3>
<form id="form">
  <input id="guess" type="number" min="1" max="100" required>
  <button id="send">Guess</button>
</form>
<p id="out">I have picked a number.</p>

<script>
  const secret = Math.floor(Math.random() * 100) + 1;
  let guesses = 0;

  const form = document.querySelector("#form");
  const input = document.querySelector("#guess");
  const out = document.querySelector("#out");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const guess = Number(input.value);
    guesses++;

    if (guess === secret) {
      out.textContent = "Correct! Your score is " + (100 - guesses) + ".";
      document.querySelector("#send").disabled = true;
    } else if (guess > secret) {
      out.textContent = guess + " is too high. Try again.";
    } else {
      out.textContent = guess + " is too low. Try again.";
    }

    input.value = "";
    input.focus();
  });
</script>`,
  quiz: [
    ask("Which gives a whole number from 1 to 100?", ["`Math.random() * 100`", "`Math.floor(Math.random() * 100) + 1`", "`Math.floor(Math.random()) * 100`"], 1, "Multiply first, round down, then add 1."),
    ask("Why call `preventDefault` here?", ["To stop the page reloading", "To pick a new number", "To clear the input"], 0, "A reload would start the game again."),
    ask("What is the score after 6 guesses?", ["`6`", "`60`", "`94`"], 2, "The score is 100 minus the number of guesses."),
    ask("Where must the secret number be created?", ["Inside the submit handler", "Outside the handler", "In the HTML"], 1, "Inside the handler it would change on every guess."),
  ],
};

export default lesson;

import { ask } from "@/content/ask";

const lesson = {
  id: "project-snake-water-gun",
  title: "Project: Snake, water, gun",
  minutes: 15,
  kind: "web",
  body: [
    { definition: "Snake, water, gun is a game like rock, paper, scissors. You and the computer each pick one of the three, and the rules decide who wins." },
    "The snake drinks the water, the water sinks the gun, and the gun beats the snake. The same two choices make a draw.",
    { graph: { nodes: { Snake: [1, 0], Water: [2, 1], Gun: [0, 1] }, edges: [["Snake", "Water"], ["Water", "Gun"], ["Gun", "Snake"]], directed: true }, caption: "Each arrow points from the winner to the loser" },

    { heading: "Syntax" },
    "An object that says what each choice beats keeps the rules short.",
    { syntax: "const beats = { s: \"w\", w: \"g\", g: \"s\" };\n\nif (beats[you] === computer) {\n  // you win\n}" },
    {
      table: [
        ["Part", "What it means"],
        ["`s`, `w`, `g`", "Snake, water and gun"],
        ["`beats[you]`", "The choice that your choice defeats"],
        ["`=== computer`", "If the computer picked that one, you win"],
      ],
    },

    { heading: "Plan" },
    {
      list: [
        "Ask for `s`, `w` or `g` with `prompt`.",
        "Let the computer pick one of the three at random.",
        "Decide: draw, win or loss.",
        "Show the result with `alert`, and ask with `confirm` whether to play again.",
      ],
    },

    { heading: "The logic first" },
    {
      code: `const beats = { s: "w", w: "g", g: "s" };

function result(you, computer) {
  if (you === computer) return "Draw";
  return beats[you] === computer ? "You win" : "You lose";
}

console.log(result("s", "w"));
console.log(result("s", "g"));
console.log(result("w", "w"));`,
      output: "You win\nYou lose\nDraw",
    },

    { heading: "Make it better" },
    {
      list: [
        "Count wins and losses over many rounds.",
        "Use three buttons in the page instead of `prompt`.",
        "Play best of five.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Not handling `null` when the player presses Cancel.",
        "Treating `S` and `s` as the same. Use `toLowerCase()`.",
        "Accepting any text. Check that the answer is one of the three letters.",
        "Writing nine separate `if` tests when a small object can hold the rules.",
      ],
    },
    { note: "`Object.hasOwn(beats, you)` is a simple way to check that the typed letter is allowed." },
  ],
  code: `<h3>Snake, water, gun</h3>
<button id="play">Play</button>
<p id="out">You: 0, computer: 0</p>

<script>
  const beats = { s: "w", w: "g", g: "s" };
  const names = { s: "snake", w: "water", g: "gun" };
  let wins = 0;
  let losses = 0;

  document.querySelector("#play").addEventListener("click", () => {
    do {
      const answer = prompt("Type s (snake), w (water) or g (gun)");
      if (answer === null) return;

      const you = answer.trim().toLowerCase();
      if (!Object.hasOwn(beats, you)) {
        alert("Please type s, w or g.");
        continue;
      }

      const computer = ["s", "w", "g"][Math.floor(Math.random() * 3)];
      let message = "Draw";
      if (beats[you] === computer) {
        message = "You win";
        wins++;
      } else if (beats[computer] === you) {
        message = "You lose";
        losses++;
      }

      alert("Computer chose " + names[computer] + ". " + message + "!");
      document.querySelector("#out").textContent = "You: " + wins + ", computer: " + losses;
    } while (confirm("Play another round?"));
  });
</script>`,
  quiz: [
    ask("Who wins: snake or water?", ["Water", "Snake", "It is a draw"], 1, "The snake drinks the water."),
    ask("How do you pick a random item from an array of 3?", ["`list[Math.floor(Math.random() * 3)]`", "`list[Math.random()]`", "`list[3]`"], 0, "The index must be 0, 1 or 2."),
    ask("What does `prompt` give when Cancel is pressed?", ["`\"\"`", "`\"cancel\"`", "`null`"], 2, "Stop the game in that case."),
    ask("With `beats = { s: \"w\", w: \"g\", g: \"s\" }`, what is `beats[\"g\"]`?", ["`\"w\"`", "`\"s\"`", "`\"g\"`"], 1, "The gun beats the snake."),
  ],
};

export default lesson;

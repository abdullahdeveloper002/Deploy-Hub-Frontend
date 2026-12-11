import { ask } from "@/content/ask";

const lesson = {
  id: "project-joke",
  title: "Project: Tell me a joke",
  minutes: 12,
  kind: "web",
  body: [
    { definition: "In this project a page shows a random joke from a list, and a new one every time the page loads." },
    "It practises arrays, random numbers and writing HTML into the page with `innerHTML`.",
    { flow: ["A list of jokes", "A random index", "Show it in a div"], caption: "What happens on every load" },

    { heading: "Syntax" },
    { syntax: "const index = Math.floor(Math.random() * list.length);\nbox.innerHTML = \"<p>\" + list[index] + \"</p>\";" },
    {
      table: [
        ["Part", "What it means"],
        ["`list.length`", "How many items there are, so the index always fits"],
        ["`list[index]`", "The chosen item"],
        ["`innerHTML`", "The HTML inside the element"],
      ],
    },

    { heading: "Plan" },
    {
      list: [
        "Write an array with at least 10 jokes.",
        "Choose a random index.",
        "Put the joke inside a `div` with `innerHTML`.",
      ],
    },

    { heading: "The logic first" },
    {
      code: `const jokes = ["First joke", "Second joke", "Third joke"];

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

console.log(jokes.includes(pick(jokes)));`,
      output: "true",
    },
    "`innerHTML` reads the text as HTML. That is fine for jokes you wrote yourself. For text from users or from another website, use `textContent`, or it could run harmful code.",

    { heading: "Make it better" },
    {
      list: [
        "Add a button that shows another joke without reloading.",
        "Never show the same joke twice in a row.",
        "Load the jokes from a joke website with `fetch`.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Multiplying by a fixed number instead of `list.length`, so new jokes are never chosen.",
        "Using `Math.round`, which can give an index past the end.",
        "Putting text from the internet into `innerHTML`.",
      ],
    },
    { note: "Press Run to reload the preview and get another joke." },
  ],
  code: `<h3>Tell me a joke</h3>
<div id="joke"></div>
<button id="next">Another one</button>

<script>
  const jokes = [
    "Why did the developer go broke? He used up all his cache.",
    "Why do programmers like dark mode? Light attracts bugs.",
    "I told my computer I needed a break. It froze.",
    "Why was the function sad? Nobody called it.",
    "There are 10 kinds of people: those who read binary and those who do not.",
    "Why did the loop stop? It reached its limit.",
    "My code has no bugs. It has surprise features.",
    "Why was the array so calm? It knew where everything was.",
    "What is a computer's favourite snack? Microchips.",
    "I would tell you a UDP joke, but you might not get it.",
  ];

  const box = document.querySelector("#joke");

  function show() {
    const joke = jokes[Math.floor(Math.random() * jokes.length)];
    box.innerHTML = "<p><b>" + joke + "</b></p>";
  }

  document.querySelector("#next").addEventListener("click", show);
  show();
</script>`,
  quiz: [
    ask("Which gives a valid random index for `list`?", ["`Math.random() * list.length`", "`Math.floor(Math.random() * list.length)`", "`list.length`"], 1, "An index must be a whole number below the length."),
    ask("When is `innerHTML` safe to use?", ["With text you wrote yourself", "With any user input", "Never"], 0, "Other people's text could contain harmful HTML."),
    ask("What does `list[list.length]` give?", ["The last item", "The first item", "`undefined`"], 2, "The last index is `length - 1`."),
    ask("Why call `show()` once at the end of the script?", ["To delete the jokes", "So a joke is there as soon as the page loads", "To stop the button"], 1, "The button only works after a click."),
  ],
};

export default lesson;

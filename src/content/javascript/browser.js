import { ask } from "@/content/ask";

const lesson = {
  id: "browser",
  title: "JavaScript in the browser",
  minutes: 10,
  kind: "web",
  body: [
    { definition: "A browser has a JavaScript engine that runs the code of a web page. The browser also gives that code ready-made objects for working with the page and the window." },
    "JavaScript was first made to bring web pages to life. You can write it right inside a page's HTML, or in a separate file.",
    "For your safety, code on a page is limited. It cannot freely read the files on your computer, and a page from one site cannot read your data on another site.",

    { heading: "Syntax" },
    { syntax: "<script>\n  // code inside the page\n</script>\n<script src=\"app.js\" defer></script>\n\nalert(message);\nconst text = prompt(question, defaultText);\nconst yes = confirm(question);" },
    {
      table: [
        ["Part", "What it means"],
        ["`<script>`", "Holds JavaScript, or loads it from a file"],
        ["`src`", "The address of a script file"],
        ["`defer`", "Run the file only after the HTML has been read"],
        ["`alert`", "Shows a message with an OK button"],
        ["`prompt`", "Asks the user to type something"],
        ["`confirm`", "Asks a question with OK and Cancel"],
      ],
    },

    { heading: "The window, the DOM and the BOM" },
    "In a browser, one big global object called `window` holds almost everything. Its tools fall into three groups.",
    { tree: ["window", "DOM", "BOM", "JavaScript"], caption: "What your code can use in a browser" },
    {
      table: [
        ["Group", "What it is for", "Examples"],
        ["DOM (Document Object Model)", "The page content, as objects", "`document.body`"],
        ["BOM (Browser Object Model)", "Everything about the browser except the page", "`location`, `history`, `alert`"],
        ["JavaScript itself", "The language, in a browser or not", "`Array`, `Math`, `Date`"],
      ],
    },
    "For example, the DOM can change the page colour, and the BOM can send the visitor to another address.",
    {
      code: `<h3>My page</h3>

<script>
  // DOM: change the page
  document.body.style.background = "lightgreen";

  // BOM: go to another address. Remove the // to try it
  // location.href = "https://example.com";
</script>`,
    },

    { heading: "Where to put a script" },
    "Short code can sit inside the page. Longer code is better in its own `.js` file: several pages can share it, and the browser can keep a copy in its cache instead of downloading it again.",
    {
      code: `<!-- Internal: written in the page -->
<script>
  alert("Hello");
</script>

<!-- External: loaded from a file -->
<script src="/js/app.js" defer></script>`,
    },

    { heading: "alert, prompt and confirm" },
    "All three pause your code until the user answers. The browser decides where the box appears and how it looks, and you cannot style it.",
    {
      table: [
        ["Function", "Gives back"],
        ["`alert(message)`", "Nothing (`undefined`)"],
        ["`prompt(question, default)`", "The typed text as a string, or `null` for Cancel"],
        ["`confirm(question)`", "`true` for OK, `false` for Cancel"],
      ],
    },
    {
      code: `<button id="ask">Ask my name</button>

<script>
  document.querySelector("#ask").addEventListener("click", () => {
    const name = prompt("What is your name?", "Muhammad Abdullah");
    if (name === null) return; // Cancel was pressed

    if (confirm("Is " + name + " correct?")) {
      alert("Welcome, " + name);
    }
  });
</script>`,
    },

    { heading: "Developer tools" },
    "Every modern browser has developer tools. In Chrome and Edge, press F12 to open them.",
    {
      table: [
        ["Panel", "What you see"],
        ["Elements", "The HTML elements of the page"],
        ["Console", "Errors and logs. You can also type JavaScript here"],
        ["Network", "Every request the page makes"],
        ["Sources", "Your files, where you can pause the code"],
      ],
    },

    { heading: "Console methods" },
    "`console.log` is only one of several tools.",
    {
      code: `console.log("log: a normal message");
console.info("info: extra information");
console.warn("warn: be careful");
console.error("error: something failed");`,
      output: "log: a normal message\ninfo: extra information\nwarn: be careful\nerror: something failed",
    },
    "Some methods are best seen in the real developer tools.",
    {
      code: `const users = [{ name: "Ali", age: 20 }];

console.table(users);                      // shows a table
console.assert(1 + 1 === 3, "Wrong sum");  // speaks only if the test is false
console.clear();                           // empties the console`,
    },
    {
      table: [
        ["Method", "What it does"],
        ["`console.log()`", "Prints a message"],
        ["`console.info()`", "Prints information"],
        ["`console.warn()`", "Prints a warning"],
        ["`console.error()`", "Prints an error"],
        ["`console.table()`", "Shows data as a table"],
        ["`console.assert(test, message)`", "Prints the message when the test is false"],
        ["`console.clear()`", "Clears the console"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Doing maths with a `prompt` answer without `Number()`. The answer is a string.",
        "Forgetting that `prompt` gives `null` when the user presses Cancel.",
        "Using `document.body` in a script placed before `<body>`. It is still `null` there.",
        "Using many `alert` boxes. They block the whole page and annoy visitors.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "Ask for an age with `prompt`, and use `alert` to say whether the person can drive.",
        "Use `confirm` to ask whether to show the question again.",
        "If the age is negative, report it with `console.error`.",
        "In your own HTML file, go to another website when the user types a number greater than 4.",
        "Change the page background to the colour typed into a `prompt`.",
      ],
    },
    { note: "The full list of console methods is on MDN, a free reference site for web developers. You do not need to learn them all at once." },
  ],
  code: `<h3>Can you drive?</h3>
<button id="check">Check my age</button>
<button id="paint">Pick a background</button>
<p id="out"></p>

<script>
  const out = document.querySelector("#out");

  document.querySelector("#check").addEventListener("click", () => {
    do {
      const answer = prompt("How old are you?");
      if (answer === null) return;

      const age = Number(answer);
      if (age < 0) {
        console.error("Age cannot be negative");
        out.textContent = "That age is not possible.";
      } else {
        out.textContent = age >= 18 ? "You can drive." : "You cannot drive yet.";
      }
      alert(out.textContent);
    } while (confirm("Check another age?"));
  });

  document.querySelector("#paint").addEventListener("click", () => {
    const color = prompt("Which colour?", "yellow");
    if (color) document.body.style.background = color;
  });
</script>`,
  quiz: [
    ask("What does `prompt` give when the user presses Cancel?", ["An empty string", "`null`", "`false`"], 1, "Check for `null` before you use the answer."),
    ask("Which object represents the page content?", ["`document`", "`location`", "`history`"], 0, "`document` is the entry point of the DOM."),
    ask("Why put a long script in its own file?", ["It then needs no browser", "It hides the code from everyone", "The browser can cache it and pages can share it"], 2, "A cached file does not have to be downloaded again."),
    ask("What does `confirm` return when the user presses OK?", ["`\"OK\"`", "`true`", "`1`"], 1, "Cancel gives `false`."),
  ],
};

export default lesson;

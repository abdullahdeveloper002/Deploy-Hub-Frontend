import { ask } from "@/content/ask";

const lesson = {
  id: "introduction",
  title: "Introduction to JavaScript",
  minutes: 7,
  body: [
    { definition: "JavaScript is a programming language that makes web pages react and change. A program is a list of instructions that the computer follows one by one." },
    "JavaScript is the programming language of the web. It reacts to clicks, changes the page and talks to servers. HTML gives a page its content, CSS gives it its look, and JavaScript gives it behaviour.",
    "`console.log()` prints a value. It is the quickest way to see what your code is doing.",

    { heading: "What is programming?" },
    "Programming means writing a program: a set of exact instructions that tells a computer what to do.",
    "A computer does exactly what you write, not what you meant. It does not guess, so every step has to be clear and complete.",
    { flow: ["A task", "Small exact steps", "Code", "The computer runs it"], caption: "From an idea to a working program" },

    { heading: "JavaScript and ECMAScript" },
    "ECMAScript is the written standard that describes how the language must work. JavaScript is the language that follows that standard. The standard exists so that every browser understands the same code.",
    "You will see names such as ES6 or ES2015. They are versions of the standard. A new one is published every year.",

    { heading: "Ways to run JavaScript" },
    {
      table: [
        ["Where", "How"],
        ["Browser console", "Open the developer tools (often F12), choose Console, type code and press Enter"],
        ["Node.js", "Install Node.js, save your code in a file and run it with the command `node app.js`"],
        ["Web page", "Put the code inside a `<script>` element, or load a `.js` file with it"],
        ["This site", "Edit the code under a lesson and press Run"],
      ],
    },

    { heading: "Syntax" },
    { syntax: "// A comment\nconsole.log(value);" },
    {
      table: [
        ["Part", "What it means"],
        ["`//`", "Starts a comment. JavaScript ignores the rest of the line"],
        ["`console.log`", "A built-in tool that prints"],
        ["`( )`", "Holds what you want to print"],
        ["`value`", "Text, a number or a calculation"],
        ["`;`", "Marks the end of an instruction"],
      ],
    },

    { heading: "When to use JavaScript" },
    {
      list: [
        "To react when someone clicks, types or scrolls.",
        "To change text or styles on a page without loading it again.",
        "To check a form before it is sent.",
        "To load new data from a server.",
        "To write server programs and tools too, with Node.js.",
      ],
    },

    { heading: "Examples" },
    "Instructions run from top to bottom, one line at a time.",
    {
      code: `console.log("First");
console.log("Second");`,
      output: "First\nSecond",
    },
    "Text goes inside quotes. Without quotes, JavaScript calculates the value.",
    {
      code: `console.log(10 - 4);
console.log("10 - 4");`,
      output: "6\n10 - 4",
    },
    "On a web page, JavaScript is written inside a `<script>` element or in a separate `.js` file.",
    {
      code: `<!-- Code inside the page -->
<script>
  console.log("Hello from the page");
</script>

<!-- Code from a file -->
<script src="app.js"></script>`,
    },

    { heading: "Console methods and comments" },
    {
      table: [
        ["Write this", "What it does"],
        ["`console.log(value)`", "Prints a value"],
        ["`console.warn(value)`", "Prints a warning"],
        ["`console.error(value)`", "Prints an error message"],
        ["`console.log(a, b)`", "Prints several values with a space between them"],
        ["`// text`", "A comment on one line"],
        ["`/* text */`", "A comment that can cover many lines"],
      ],
    },

    "A comment can also switch a line off for a while, so that it does not run.",
    {
      code: `/* This comment
   covers two lines. */
let light = "on";
// light = "off";   this line is switched off
console.log(light); // prints on`,
      output: "on",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `Console.log`. Capital letters matter, so it must be `console.log`.",
        "Forgetting a quote or a bracket. The program then does not run at all.",
        "Thinking Java and JavaScript are the same. They are two different languages.",
      ],
    },
    { note: "Press Run to try the code below. Lines that start with `//` are comments, which JavaScript ignores." },
  ],
  code: `// Print some messages
console.log("Hello, JavaScript!");
console.log(2 + 3);
console.log("2 + 3");`,
  quiz: [
    ask("What does `console.log()` do?", ["Saves a file", "Prints a value", "Ends the program"], 1, "It writes to the console."),
    ask("How do you write a comment?", ["`// like this`", "`<!-- like this -->`", "`# like this`"], 0, "`//` starts a one-line comment."),
    ask("What does `console.log(\"4 + 4\")` print?", ["`8`", "`44`", "`4 + 4`"], 2, "Quotes make it text, so nothing is calculated."),
    ask("In what order do instructions normally run?", ["From top to bottom", "From bottom to top", "All at the same time"], 0, "JavaScript runs one line after another."),
  ],
};

export default lesson;

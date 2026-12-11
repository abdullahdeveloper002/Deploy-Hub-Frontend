import { ask } from "@/content/ask";

const lesson = {
  id: "introduction",
  title: "Introduction to JavaScript",
  minutes: 5,
  body: [
    { definition: "JavaScript is a programming language that makes web pages react and change. A program is a list of instructions that the computer follows one by one." },
    "JavaScript is the programming language of the web. It reacts to clicks, changes the page and talks to servers. HTML gives a page its content, CSS gives it its look, and JavaScript gives it behaviour.",
    "`console.log()` prints a value. It is the quickest way to see what your code is doing.",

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

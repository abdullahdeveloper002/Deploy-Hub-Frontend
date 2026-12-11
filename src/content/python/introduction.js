import { ask } from "@/content/ask";

const lesson = {
  id: "introduction",
  title: "Introduction to Python",
  minutes: 8,
  body: [
    { definition: "Python is a programming language. You write instructions as text, and the computer carries them out one after another." },
    "Python is popular with beginners because its code is short and easy to read. People use it for websites, data work, science, automation and AI.",

    { heading: "What is programming?" },
    "People talk to each other in a language such as Urdu or English. To tell a computer what to do, we use a programming language. Programming means writing those instructions.",
    { flow: ["You write code", "Python reads it", "Computer does it"], caption: "From your text to action" },
    {
      table: [
        ["Feature", "What it means for you"],
        ["Easy to read", "It looks close to plain English, so you build things sooner"],
        ["Free and open source", "Anyone can use it and see how it is made"],
        ["High level", "You do not manage the memory or the processor yourself"],
        ["Portable", "The same code works on Windows, macOS and Linux"],
      ],
    },

    { heading: "Syntax" },
    "The first tool you need is `print()`. It shows a value on the screen.",
    { syntax: "print(value)\nprint(first, second)\n# a comment" },
    {
      table: [
        ["Part", "What it means"],
        ["`print`", "The name of the function that shows output"],
        ["`( )`", "Round brackets hold what you want to show"],
        ["`value`", "A number, text or the result of a calculation"],
        ["`,`", "Separates several values. They are printed with a space between them"],
        ["`#`", "Starts a comment. Python ignores the rest of the line"],
      ],
    },

    { heading: "When to use Python" },
    {
      list: [
        "To learn programming with a simple, clean language.",
        "To do a boring task automatically, such as renaming many files.",
        "To work with numbers, tables and data.",
        "To build the server side of a website.",
      ],
    },

    { heading: "Examples" },
    "Text must be inside quotes. Single quotes and double quotes both work.",
    {
      code: `print("Good morning!")
print('I am learning Python.')`,
      output: "Good morning!\nI am learning Python.",
    },
    "Python can calculate. Do not put quotes around a calculation if you want the answer.",
    {
      code: `print(7 + 5)
print("7 + 5")`,
      output: "12\n7 + 5",
    },
    "Comments explain code to people. Python does not run them.",
    {
      code: `# Work out the number of hours in a week.
print("Hours:", 24 * 7)`,
      output: "Hours: 168",
    },

    { heading: "How Python reads your code" },
    {
      table: [
        ["Rule", "What it means"],
        ["Top to bottom", "Line 1 runs first, then line 2, and so on"],
        ["One instruction per line", "You do not need a semicolon at the end"],
        ["Indentation matters", "Spaces at the start of a line show which lines belong together"],
        ["Case matters", "`print` works, but `Print` does not"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting a quote or a bracket. Python stops with a `SyntaxError`.",
        "Writing `Print` with a capital letter. This gives a `NameError`.",
        "Adding spaces at the start of a line for no reason. This gives an `IndentationError`.",
      ],
    },
    { note: "Change the code in the playground and run it. Trying things is the fastest way to learn. Errors do no harm: read the last line to see what went wrong." },
  ],
  code: `# Change the text, then run the code again.
print("Hello from Python!")
print("2 + 3 =", 2 + 3)
print("Days in two weeks:", 7 * 2)`,
  quiz: [
    ask("Which line shows the word Hi?", ["`echo Hi`", "`print(\"Hi\")`", "`show(\"Hi\")`"], 1, "`print()` shows a value, and text needs quotes."),
    ask("What starts a comment in Python?", ["`#`", "`//`", "`--`"], 0, "Python ignores everything after `#` on that line."),
    ask("What does `print(\"4 + 4\")` show?", ["`8`", "An error", "`4 + 4`"], 2, "The quotes make it text, so Python does not calculate it."),
    ask("Why do the spaces at the start of a line matter?", ["They make the code run faster", "They are only decoration", "They show which lines belong together"], 2, "Python uses indentation to group lines."),
  ],
};

export default lesson;

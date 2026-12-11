import { ask } from "@/content/ask";

const lesson = {
  id: "first-program",
  title: "First program and comments",
  minutes: 8,
  body: [
    { definition: "A Python program is a text file whose name ends in `.py`. Python reads it and carries out its lines." },
    "The code box on this site already runs Python for you. To write programs on your own computer, you install Python once.",

    { heading: "Install Python" },
    {
      list: [
        "Go to `python.org` and open the Downloads page.",
        "Run the installer for your system: Windows, macOS or Linux.",
        "On Windows, tick the box that adds Python to `PATH`. Then the terminal can find it.",
        "Open a terminal and type `python --version`. A version number means it works. On macOS and Linux the command is often `python3`.",
      ],
    },

    { heading: "Syntax" },
    { syntax: "python file_name.py\npython\n# a comment" },
    {
      table: [
        ["Part", "What it means"],
        ["`python file_name.py`", "Typed in a terminal. Runs that file"],
        ["`python` alone", "Opens the interactive mode, where you type one line at a time"],
        ["`#`", "Starts a comment, which Python does not run"],
      ],
    },

    { heading: "Your first file" },
    "Make a file called `hello.py`, write this line in it and save it.",
    {
      code: `print("Hello, world!")`,
      output: "Hello, world!",
    },
    "Then open a terminal in the same folder and type `python hello.py`. `print` is a function: you will learn more about functions later.",
    { flow: ["Write hello.py", "python hello.py", "Python reads it", "Output on screen"], caption: "How a Python file is run" },

    { heading: "Python as a calculator" },
    "Type `python` alone and press Enter. You see `>>>`. Type a calculation and the answer appears at once. Type `exit()` to leave.",
    { syntax: ">>> 8 + 4\n12\n>>> 7 * 6\n42\n>>> exit()" },
    "This mode is called the REPL. The name lists what it does, over and over.",
    { flow: ["Read your line", "Evaluate it", "Print the result", "Loop again"], caption: "REPL: Read, Evaluate, Print, Loop" },

    { heading: "Comments" },
    "A comment is a note for people. Use it to say what the code does, who wrote it or when.",
    {
      code: `# Author: Muhammad Abdullah
# This program greets the reader.
print("Welcome!")  # a comment can follow code`,
      output: "Welcome!",
    },
    "For a note over several lines, many people put it between three quotes. Strictly, this is a string that nothing uses, not a real comment, but the program behaves the same.",
    {
      code: `'''
This program adds two prices.
It was written for practice.
'''
print(40 + 60)`,
      output: "100",
    },
    {
      table: [
        ["Kind", "Written with", "Use it for"],
        ["One line", "`#`", "Short notes. This is the real comment"],
        ["Several lines", "`''' text '''`", "Long notes at the top of a file or function"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Typing `python hello.py` inside the `>>>` prompt. It is a terminal command, not Python code.",
        "Running the command from a different folder. Python then says it cannot find the file.",
        "Saving the file as `hello.py.txt`. Check the real file name.",
      ],
    },
    { note: "Use the REPL to try one small idea. Use a `.py` file for anything you want to keep." },

    { heading: "Practice" },
    {
      list: [
        "Write a program that prints a short poem you like, one `print()` for each line.",
        "Open the REPL and work out the 5 times table, from `5 * 1` to `5 * 10`.",
      ],
    },
  ],
  code: `# My first program
# Change the lines, then run it again.
print("Hello, world!")
print("My name is Muhammad Abdullah.")
print("5 x 3 =", 5 * 3)`,
  quiz: [
    ask("Which command runs the file `hello.py`?", ["`run hello.py`", "`python hello.py`", "`hello.py python`"], 1, "Type `python`, a space and the file name."),
    ask("What does REPL stand for?", ["Read, Evaluate, Print, Loop", "Run, Edit, Print, Leave", "Read, Enter, Process, List"], 0, "It reads a line, works it out, prints the result and waits again."),
    ask("What does Python do with the text after `#`?", ["Prints it", "Runs it first", "Ignores it"], 2, "It is a comment for people."),
    ask("Where can you download Python?", ["`python.com/store`", "`python.org`", "It cannot be downloaded"], 1, "`python.org` is the official website."),
  ],
};

export default lesson;

import { ask } from "@/content/ask";

const lesson = {
  id: "string-formatting",
  title: "String formatting",
  minutes: 9,
  body: [
    { definition: "String formatting means putting values inside text and choosing how they look." },
    "The easiest way is an f-string. Write `f` before the first quote, then put variables or calculations inside curly brackets.",

    { heading: "Syntax" },
    { syntax: "f\"text {value} more text\"\nf\"{value:format}\"" },
    {
      table: [
        ["Part", "What it means"],
        ["`f`", "Marks the string as an f-string"],
        ["`{value}`", "Is replaced by the value, such as a variable or a calculation"],
        ["`:`", "Starts the rules for how the value should look"],
        ["`format`", "The rules, for example `.2f` for two decimal places"],
      ],
    },

    { heading: "When to use f-strings" },
    {
      list: [
        "To build a message that includes names or numbers.",
        "To show money with exactly two decimal places.",
        "To line up values in neat columns.",
      ],
    },

    { heading: "Examples" },
    "An f-string turns any value into text for you. You do not need `str()`.",
    {
      code: `name = "Muhammad Abdullah"
age = 19
print(f"{name} is {age} years old.")
print(f"Next year: {age + 1}")`,
      output: "Muhammad Abdullah is 19 years old.\nNext year: 20",
    },
    "Rules after the colon control how a number looks.",
    {
      code: `price = 1234.5
print(f"{price:.2f}")
print(f"{price:,.2f}")
print(f"{0.256:.1%}")`,
      output: "1234.50\n1,234.50\n25.6%",
    },
    {
      cells: ["{", "price", ":", ",", ".2f", "}"],
      under: ["open", "the value", "rules follow", "thousands", "2 decimals", "close"],
      mark: [1],
      caption: "Reading `{price:,.2f}` piece by piece: with `price = 1234.5` it gives `1,234.50`.",
    },
    "A width makes columns. `<` puts the value on the left and `>` puts it on the right.",
    {
      code: `for item, cost in [("Tea", 3), ("Sandwich", 12)]:
    print(f"{item:<10}|{cost:>4}")`,
      output: "Tea       |   3\nSandwich  |  12",
    },

    { heading: "Common format rules" },
    {
      table: [
        ["Code", "What it does", "Result"],
        ["`f\"{5:03d}\"`", "Pads a whole number with zeros", "`005`"],
        ["`f\"{3.14159:.2f}\"`", "Two decimal places", "`3.14`"],
        ["`f\"{1000000:,}\"`", "Commas between thousands", "`1,000,000`"],
        ["`f\"{0.5:.0%}\"`", "Shows as a percentage", "`50%`"],
        ["`f\"{'ok':^6}\"`", "Centres inside a width of 6", "`  ok  `"],
        ["`f\"{x=}\"`", "Shows the name and the value", "`x=7`, when `x` is 7"],
      ],
    },

    { heading: "The format() method" },
    "Before f-strings, people used `format()`, and you will still see it. Each `{ }` is filled by one argument.",
    { syntax: "\"text {} and {}\".format(first, second)" },
    {
      table: [
        ["Part", "What it means"],
        ["`{}`", "Filled with the arguments in order"],
        ["`{0}`, `{1}`", "Filled with the argument at that position"],
        ["`{name}`", "Filled with the argument called `name`"],
      ],
    },
    {
      code: `print("{} is a good {}".format("Abdullah", "student"))
print("{1} is a good {0}".format("Abdullah", "student"))
print("{who} scored {mark}".format(who="Sara", mark=91))`,
      output: "Abdullah is a good student\nstudent is a good Abdullah\nSara scored 91",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting the `f`. Then the curly brackets are printed as they are.",
        "Using the same kind of quotes inside the brackets as outside. This only works in Python 3.12 and later, so use the other kind.",
        "Using a number rule such as `.2f` on text. This gives a `ValueError`.",
      ],
    },
    { note: "To print a real curly bracket inside an f-string, write it twice: `{{` or `}}`." },

    { heading: "Practice" },
    {
      list: ["Read a student's name, marks and phone number, then print them in one sentence with `format()`."],
    },
  ],
  code: `item = "notebook"
price = 2.5
count = 4

print(f"You bought {count} {item}s.")
print(f"Total: {price * count:.2f}")
print(f"[{item:^14}]")
print(f"{count=}")`,
  quiz: [
    ask("Which line prints the value of `x` inside text?", ["`print(\"x is {x}\")`", "`print(f\"x is {x}\")`", "`print(\"x is\" {x})`"], 1, "The `f` before the quote makes the brackets work."),
    ask("What does `f\"{2.5:.2f}\"` give?", ["`2.50`", "`2.5`", "`3`"], 0, "`.2f` means two decimal places."),
    ask("What does `print(\"{name}\")` show, without the `f`?", ["The value of `name`", "Nothing", "`{name}`"], 2, "It is a normal string, so the brackets stay as text."),
    ask("What does `f\"{7:03d}\"` give?", ["`7.000`", "`700`", "`007`"], 2, "The number is padded with zeros until it is 3 characters wide."),
  ],
};

export default lesson;

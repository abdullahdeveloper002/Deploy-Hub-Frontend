import { ask } from "@/content/ask";

const lesson = {
  id: "conditions",
  title: "Conditions",
  minutes: 7,
  body: [
    { definition: "A condition lets your program run some lines only when something is true." },
    "Python uses `if`, `elif` (short for else if) and `else`. The lines that belong to each one are indented, usually by four spaces.",

    { heading: "Syntax" },
    { syntax: "if condition:\n    first block\nelif other_condition:\n    second block\nelse:\n    last block" },
    {
      table: [
        ["Part", "What it means"],
        ["`if condition:`", "Runs the block under it when the condition is true"],
        ["`elif`", "Checked only if everything above was false. You can have many"],
        ["`else:`", "Runs when nothing above was true. It has no condition"],
        ["`:`", "Must end each of these lines"],
        ["Indentation", "Shows which lines are inside the block"],
      ],
    },

    { heading: "When to use conditions" },
    {
      list: [
        "To react differently to different values.",
        "To check that data is valid before you use it.",
        "To give a grade, a price or a message based on a number.",
      ],
    },

    { heading: "Examples" },
    "Only one block of the chain runs: the first one whose condition is true.",
    {
      code: `mark = 76

if mark >= 90:
    print("Excellent")
elif mark >= 60:
    print("Pass")
else:
    print("Try again")`,
      output: "Pass",
    },
    "Lines that are not indented run in every case.",
    {
      code: `stock = 0

if stock == 0:
    print("Sold out")
print("Thank you for visiting")`,
      output: "Sold out\nThank you for visiting",
    },
    "A short one-line form chooses between two values.",
    {
      code: `age = 15
ticket = "adult" if age >= 18 else "child"
print(ticket)`,
      output: "child",
    },

    { heading: "The match statement" },
    "When you compare one value with many exact choices, `match` can be clearer. It needs Python 3.10 or later. `_` matches anything that was not matched above.",
    {
      code: `day = "Sunday"

match day:
    case "Saturday" | "Sunday":
        print("Weekend")
    case "Friday":
        print("Almost there")
    case _:
        print("Work day")`,
      output: "Weekend",
    },

    { heading: "Which form to use" },
    {
      table: [
        ["Form", "Use it when"],
        ["`if`", "Something should happen or be skipped"],
        ["`if` and `else`", "There are two choices"],
        ["`if`, `elif`, `else`", "There are three or more choices"],
        ["`a if test else b`", "You need to pick one of two values"],
        ["`match`", "One value is compared with many fixed choices"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting the `:` at the end of the line. This gives a `SyntaxError`.",
        "Forgetting to indent the block. This gives an `IndentationError`.",
        "Putting a wide test before a narrow one. With `mark >= 60` first, `mark >= 90` is never reached.",
        "Writing `else if`. In Python it is `elif`.",
      ],
    },
    { note: "Use four spaces for each level of indentation, and do not mix tabs with spaces." },
  ],
  code: `temperature = 31

if temperature > 30:
    print("It is hot. Drink water.")
elif temperature > 15:
    print("It is a nice day.")
else:
    print("Wear a jacket.")

print("Temperature checked:", temperature)`,
  quiz: [
    ask("What must end an `if` line?", ["`;`", "`{`", "`:`"], 2, "The colon starts the block."),
    ask("How do you write \"else if\" in Python?", ["`elif`", "`else if`", "`elseif`"], 0, "`elif` is the Python keyword."),
    ask("If `x = 8`, what runs for `if x > 5:` followed by `elif x > 7:`?", ["Both blocks", "Only the `if` block", "Only the `elif` block"], 1, "The first true condition wins, and the rest are skipped."),
    ask("What does `\"yes\" if 2 > 3 else \"no\"` give?", ["`\"yes\"`", "`\"no\"`", "`False`"], 1, "The condition is false, so the value after `else` is used."),
  ],
};

export default lesson;

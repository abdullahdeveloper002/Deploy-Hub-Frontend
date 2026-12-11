import { ask } from "@/content/ask";

const lesson = {
  id: "variables",
  title: "Variables",
  minutes: 7,
  body: [
    { definition: "A variable is a name that refers to a value, so you can use the value again later." },
    "In Python you create a variable by giving it a value. There is no special keyword. The same name can get a new value at any time.",

    { heading: "Syntax" },
    { syntax: "name = value\nfirst, second = value1, value2" },
    {
      table: [
        ["Part", "What it means"],
        ["`name`", "What you call the variable. You choose this"],
        ["`=`", "Makes the name on the left refer to the value on the right"],
        ["`value`", "A number, text, list or any other value"],
        ["`first, second`", "Two names that get two values in one line"],
      ],
    },

    { heading: "When to use variables" },
    {
      list: [
        "To use the same value in more than one place.",
        "To keep a result, such as a total, so you can work with it later.",
        "To give a value a meaningful name, so the code is easier to read.",
      ],
    },

    { heading: "Examples" },
    "A variable can be changed. Python works out the right side first, then stores the result.",
    {
      code: `score = 10
score = score + 5
print(score)`,
      output: "15",
    },
    "A short form such as `+=` changes a variable using its old value.",
    {
      code: `apples = 8
apples -= 3
apples *= 2
print(apples)`,
      output: "10",
    },
    "You can give several names their values at once, and even swap two values.",
    {
      code: `left, right = "tea", "milk"
left, right = right, left
print(left, right)`,
      output: "milk tea",
    },

    { heading: "Short ways to change a value" },
    {
      table: [
        ["Short form", "Same as", "Meaning"],
        ["`x += 2`", "`x = x + 2`", "Add"],
        ["`x -= 2`", "`x = x - 2`", "Subtract"],
        ["`x *= 2`", "`x = x * 2`", "Multiply"],
        ["`x /= 2`", "`x = x / 2`", "Divide"],
      ],
    },

    { heading: "Naming rules" },
    {
      list: [
        "Use letters, digits and `_`. A name cannot start with a digit.",
        "Capital letters matter: `age` and `Age` are two different variables.",
        "Keywords such as `if`, `for` or `class` cannot be used as names.",
        "Write long names in snake case, like `first_name`.",
        "Capital names such as `MAX_SIZE` mean: please do not change this. Python does not enforce it.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using a name before it has a value. This gives a `NameError`.",
        "Writing quotes around a name: `\"score\"` is just text, `score` is the variable.",
        "Using a name like `list` or `str`. This hides the built-in tool with that name.",
      ],
    },
    { note: "Choose names that say what the value is. `total_price` is much clearer than `x`." },
  ],
  code: `name = "Muhammad Abdullah"
score = 10

score += 5

print(name)
print(score)
print(name, "has", score, "points")`,
  quiz: [
    ask("How do you create a variable in Python?", ["`var age = 20`", "`age := int 20`", "`age = 20`"], 2, "Writing the name, `=` and a value is enough."),
    ask("Which is a valid variable name?", ["`user_name`", "`2nd_user`", "`user-name`"], 0, "A name cannot start with a digit or contain `-`."),
    ask("What is `n` after `n = 5` and then `n += 3`?", ["`3`", "`8`", "`53`"], 1, "`n += 3` is short for `n = n + 3`."),
    ask("What happens if you print a name that was never given a value?", ["It prints an empty line", "A `NameError` stops the program", "It prints `0`"], 1, "Python does not know the name yet."),
  ],
};

export default lesson;

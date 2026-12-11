import { ask } from "@/content/ask";

const lesson = {
  id: "strings",
  title: "Strings",
  minutes: 8,
  body: [
    { definition: "A string is a piece of text: a row of characters inside quotes." },
    "Each character has a position, called an index. The first index is `0`, not `1`. A string cannot be changed after it is made, so string tools give you a new string.",

    { heading: "Syntax" },
    { syntax: "text[index]\ntext[start:stop]\ntext.method()" },
    {
      table: [
        ["Part", "What it means"],
        ["`text`", "A string, or a variable that holds one"],
        ["`[index]`", "Takes one character. Negative numbers count from the end"],
        ["`[start:stop]`", "Takes a slice, from `start` up to but not including `stop`"],
        ["`.method()`", "Runs a string tool, such as `.upper()`"],
      ],
    },

    { heading: "When to use string tools" },
    {
      list: [
        "To clean up text that a person typed.",
        "To cut a part out of a longer text.",
        "To check if a word is inside a sentence.",
        "To split a line into separate words.",
      ],
    },

    { heading: "Examples" },
    "Use square brackets to take characters from a string.",
    {
      code: `word = "Python"
print(word[0])
print(word[-1])
print(word[0:3])
print(len(word))`,
      output: "P\nn\nPyt\n6",
    },
    "Methods return a new string. The old one stays the same.",
    {
      code: `name = "  muhammad abdullah  "
clean = name.strip().title()
print(clean)
print(len(name), len(clean))`,
      output: "Muhammad Abdullah\n21 17",
    },
    "`split()` breaks text into a list, and `join()` puts a list back together.",
    {
      code: `line = "red,green,blue"
colours = line.split(",")
print(colours)
print(" and ".join(colours))`,
      output: "['red', 'green', 'blue']\nred and green and blue",
    },

    { heading: "Useful string tools" },
    {
      table: [
        ["Code", "What it gives"],
        ["`text.upper()`", "All capital letters"],
        ["`text.lower()`", "All small letters"],
        ["`text.strip()`", "No spaces at the start or end"],
        ["`text.replace(old, new)`", "Every `old` changed to `new`"],
        ["`text.split(mark)`", "A list of parts"],
        ["`text.find(part)`", "The index of `part`, or `-1` if it is not there"],
        ["`text.count(part)`", "How many times `part` appears"],
        ["`text.startswith(part)`", "`True` or `False`"],
        ["`part in text`", "`True` if the text contains `part`"],
        ["`len(text)`", "The number of characters"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Calling `text.upper()` and expecting `text` to change. Save the result: `text = text.upper()`.",
        "Trying `text[0] = \"J\"`. Strings cannot be changed, so this gives a `TypeError`.",
        "Using an index that is too big. This gives an `IndexError`.",
        "Mixing quotes: a string that opens with `\"` must also close with `\"`.",
      ],
    },
    { note: "Use three quotes, `\"\"\"`, for text that goes over several lines. Inside a normal string, `\\n` starts a new line." },
  ],
  code: `sentence = "learning python is fun"

print(sentence.title())
print(sentence.upper())
print(sentence.split())
print("Letter n appears", sentence.count("n"), "times")
print("python" in sentence)`,
  quiz: [
    ask("What is `\"cat\"[0]`?", ["`\"a\"`", "`\"cat\"`", "`\"c\"`"], 2, "The first index is `0`."),
    ask("What does `\"banana\"[1:4]` give?", ["`\"ana\"`", "`\"ban\"`", "`\"anan\"`"], 0, "It takes indexes 1, 2 and 3. The stop index is left out."),
    ask("What does `\"Hi\".upper()` give?", ["`\"hi\"`", "`\"HI\"`", "`\"Hi\"`"], 1, "`upper()` makes all letters capitals."),
    ask("Can you change one character of an existing string?", ["Yes, with square brackets", "Yes, with `.set()`", "No, you make a new string"], 2, "Strings are immutable, which means they cannot be changed."),
  ],
};

export default lesson;

import { ask } from "@/content/ask";

const lesson = {
  id: "files",
  title: "Files",
  minutes: 8,
  body: [
    { definition: "A file keeps data after a program ends. Python can create, read and change files with `open()`." },
    "Real files live on a computer, so to work with them you need Python on your own machine. The playground has only a temporary file system in the browser's memory. You can practise there, but the files are not saved on your disk and are gone when you reload the page.",

    { heading: "Syntax" },
    { syntax: "with open(path, mode, encoding=\"utf-8\") as file:\n    file.read()\n    file.write(text)" },
    {
      table: [
        ["Part", "What it means"],
        ["`with`", "Closes the file for you when the block ends"],
        ["`path`", "The name or location of the file"],
        ["`mode`", "What you want to do, such as `\"r\"` to read or `\"w\"` to write"],
        ["`encoding=\"utf-8\"`", "How characters are stored. It works for all languages"],
        ["`file`", "The name you use for the open file inside the block"],
      ],
    },

    { heading: "When to use files" },
    {
      list: [
        "To save results so you can use them tomorrow.",
        "To read a list of data that someone else made.",
        "To keep a log of what a program did.",
      ],
    },

    { heading: "Examples" },
    "Write a file, then read it back. `write()` does not add new lines, so add `\\n` yourself.",
    {
      code: `with open("notes.txt", "w", encoding="utf-8") as file:
    file.write("Buy rice\\n")
    file.write("Call Mum\\n")

with open("notes.txt", encoding="utf-8") as file:
    print(file.read(), end="")`,
      output: "Buy rice\nCall Mum",
    },
    "Mode `\"a\"` adds to the end. A `for` loop reads one line at a time.",
    {
      code: `with open("log.txt", "w", encoding="utf-8") as file:
    file.write("start\\n")

with open("log.txt", "a", encoding="utf-8") as file:
    file.write("stop\\n")

with open("log.txt", encoding="utf-8") as file:
    for number, line in enumerate(file, start=1):
        print(number, line.strip())`,
      output: "1 start\n2 stop",
    },
    "Reading a file that does not exist raises an error you can catch.",
    {
      code: `try:
    with open("missing-file.txt", encoding="utf-8") as file:
        print(file.read())
except FileNotFoundError:
    print("No such file yet.")`,
      output: "No such file yet.",
    },

    { heading: "A file in memory" },
    "`io.StringIO` is a text object that behaves like a file but lives in memory. It is handy for practice and tests.",
    {
      code: `import io

fake_file = io.StringIO("tea,3\\ncoffee,5\\n")

for line in fake_file:
    drink, price = line.strip().split(",")
    print(drink, price)`,
      output: "tea 3\ncoffee 5",
    },

    { heading: "Modes and methods" },
    {
      table: [
        ["Code", "What it does"],
        ["`\"r\"`", "Read. The default. The file must exist"],
        ["`\"w\"`", "Write. Creates the file, or empties an old one"],
        ["`\"a\"`", "Append. Adds to the end"],
        ["`\"x\"`", "Create. Fails if the file already exists"],
        ["`file.read()`", "All the text as one string"],
        ["`file.readline()`", "The next line"],
        ["`file.readlines()`", "A list of lines"],
        ["`file.write(text)`", "Writes a string"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Opening with `\"w\"` when you meant `\"a\"`. The old content is deleted at once.",
        "Passing a number to `write()`. It takes text only, so use `str()` or an f-string.",
        "Reading a file twice in one block. After `read()` you are at the end, so the second call gives empty text.",
      ],
    },
    { note: "Always open files with `with`. Then they are closed properly, even if an error happens." },
  ],
  code: `# These files live in the browser's memory only.
with open("scores.txt", "w", encoding="utf-8") as file:
    file.write("Abdullah 12\\n")
    file.write("Ben 9\\n")

with open("scores.txt", encoding="utf-8") as file:
    for line in file:
        name, score = line.split()
        print(f"{name} scored {score}")`,
  quiz: [
    ask("Which mode adds text to the end of a file?", ["`\"w\"`", "`\"a\"`", "`\"r\"`"], 1, "`a` stands for append."),
    ask("What is the benefit of `with open(...)`?", ["The file is closed for you", "The file opens faster", "The file cannot be changed"], 0, "The file is closed when the block ends."),
    ask("What happens to an existing file opened with `\"w\"`?", ["Nothing", "New text is added after the old", "It is emptied"], 2, "Write mode starts with an empty file."),
    ask("What is `io.StringIO`?", ["A tool for deleting files", "A way to print faster", "A file-like object in memory"], 2, "You can read and write it without touching the disk."),
  ],
};

export default lesson;

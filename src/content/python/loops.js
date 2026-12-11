import { ask } from "@/content/ask";

const lesson = {
  id: "loops",
  title: "Loops",
  minutes: 8,
  body: [
    { definition: "A loop runs the same lines again and again, so you write them only once." },
    "Python has two loops. A `for` loop goes through items one by one. A `while` loop keeps going as long as a condition is true.",

    { heading: "Syntax" },
    { syntax: "for item in items:\n    block\n\nwhile condition:\n    block" },
    {
      table: [
        ["Part", "What it means"],
        ["`item`", "A variable that gets the next item on each round"],
        ["`items`", "Something you can go through: a list, a string, a `range`"],
        ["`condition`", "Checked before every round of a `while` loop"],
        ["`block`", "The indented lines that repeat"],
      ],
    },

    { heading: "When to use each loop" },
    {
      list: [
        "Use `for` when you have a group of items or know how many rounds you need.",
        "Use `while` when you do not know how many rounds it will take.",
      ],
    },

    { heading: "Examples" },
    "`range(5)` gives the numbers 0 to 4. The last number is not included.",
    {
      code: `for number in range(5):
    print(number)`,
      output: "0\n1\n2\n3\n4",
    },
    "A `while` loop needs something inside it that will make the condition false in the end.",
    {
      code: `money = 20
weeks = 0

while money < 50:
    money += 10
    weeks += 1

print(weeks, "weeks")`,
      output: "3 weeks",
    },
    "`enumerate()` gives each item together with its position.",
    {
      code: `fruits = ["apple", "mango", "fig"]

for position, fruit in enumerate(fruits, start=1):
    print(position, fruit)`,
      output: "1 apple\n2 mango\n3 fig",
    },
    "`break` leaves the loop. `continue` jumps to the next round.",
    {
      code: `for number in range(1, 10):
    if number == 3:
        continue
    if number == 6:
        break
    print(number)`,
      output: "1\n2\n4\n5",
    },

    { heading: "Loop tools" },
    {
      table: [
        ["Code", "What it does"],
        ["`range(stop)`", "Numbers from 0 up to `stop`, not included"],
        ["`range(start, stop)`", "Numbers from `start` up to `stop`"],
        ["`range(start, stop, step)`", "Counts in steps. A negative step counts down"],
        ["`enumerate(items)`", "Position and item together"],
        ["`zip(first, second)`", "Pairs from two groups"],
        ["`break`", "Stops the loop"],
        ["`continue`", "Skips to the next round"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing a `while` loop whose condition never becomes false. It runs forever. Here it is stopped after 5 seconds.",
        "Expecting `range(5)` to include `5`. Use `range(1, 6)` to count from 1 to 5.",
        "Adding or removing items in a list while looping over it. Items get skipped.",
      ],
    },
    { note: "If you only need to repeat something and do not use the number, name it `_`, as in `for _ in range(3):`." },
  ],
  code: `# The 3 times table.
for number in range(1, 6):
    print(f"3 x {number} = {3 * number}")

count = 3
while count > 0:
    print(count)
    count -= 1

print("Go!")`,
  quiz: [
    ask("Which numbers does `range(3)` give?", ["1, 2, 3", "0, 1, 2", "0, 1, 2, 3"], 1, "It starts at 0 and stops before 3."),
    ask("What does `break` do?", ["Leaves the loop", "Skips one round", "Pauses the program"], 0, "`continue` is the one that skips a round."),
    ask("Which loop fits \"repeat until the password is correct\"?", ["`for` with `range(3)`", "`if`", "`while`"], 2, "You do not know how many tries it will take."),
    ask("What is printed by `for letter in \"ok\": print(letter)`?", ["`ok`", "`letter`", "`o` then `k`"], 2, "Looping over a string gives one character at a time."),
    ask("What does `range(10, 0, -5)` give?", ["10, 5", "10, 5, 0", "5, 0"], 0, "It counts down by 5 and stops before 0."),
  ],
};

export default lesson;

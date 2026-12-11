import { ask } from "@/content/ask";

const lesson = {
  id: "perfect-guess",
  title: "Project: Guess the number",
  minutes: 15,
  body: [
    { definition: "The computer picks a secret number, and you guess until you find it." },
    "After each guess the program says `Lower number please` or `Higher number please`. At the end it tells you how many guesses you used. This project uses loops, conditions and the `random` module.",

    { heading: "The plan" },
    { flow: ["Pick a number", "Read a guess", "Give a hint", "Repeat until right", "Show the count"] },

    { heading: "Syntax" },
    { syntax: "import random\nsecret = random.randint(low, high)\n\nwhile guess != secret:\n    ..." },
    {
      table: [
        ["Part", "What it means"],
        ["`random.randint(low, high)`", "A whole number from `low` to `high`, both included"],
        ["`!=`", "Is not equal to"],
        ["`while`", "Keeps asking while the guess is wrong"],
      ],
    },

    { heading: "Step 1: give a hint" },
    "Start with a fixed secret and a list of guesses, so you can test the program.",
    {
      code: `secret = 42
guesses = [50, 25, 42]

for count, guess in enumerate(guesses, start=1):
    if guess > secret:
        print("Lower number please")
    elif guess < secret:
        print("Higher number please")
    else:
        print("Correct in", count, "guesses")`,
      output: "Lower number please\nHigher number please\nCorrect in 3 guesses",
    },

    { heading: "Step 2: the full game" },
    "`input()` does not work on this site. Run this on your own computer.",
    { syntax: "import random\n\nsecret = random.randint(1, 100)\nguess = None\ncount = 0\n\nwhile guess != secret:\n    text = input(\"Guess from 1 to 100: \")\n    if not text.isdigit():\n        print(\"Please type a number.\")\n        continue\n    guess = int(text)\n    count += 1\n    if guess > secret:\n        print(\"Lower number please\")\n    elif guess < secret:\n        print(\"Higher number please\")\n\nprint(\"Correct in\", count, \"guesses\")" },

    { heading: "The smart way to guess" },
    "Always guess the middle of what is left. Each hint then removes about half of the numbers.",
    {
      code: `secret = 73
low, high = 1, 100
count = 0

while True:
    guess = (low + high) // 2
    count += 1
    print(guess)
    if guess == secret:
        break
    if guess < secret:
        low = guess + 1
    else:
        high = guess - 1

print("Found in", count)`,
      output: "50\n75\n62\n68\n71\n73\nFound in 6",
    },
    { bars: [["One by one", 100], ["Middle guess", 7]], unit: "guesses", caption: "The most guesses ever needed for a number from 1 to 100" },

    { heading: "Common mistakes" },
    {
      list: [
        "Picking the secret inside the loop. It then changes after every guess.",
        "Comparing the typed text with a number. Use `int()` first.",
        "Forgetting to count the last, correct guess.",
      ],
    },
    { note: "While testing, print the secret number so you can check the hints." },

    { heading: "Practice" },
    {
      list: [
        "Give the player only seven tries.",
        "Keep the best score in a file and tell the player when it is beaten.",
        "Swap places: you think of a number and the program guesses it from your hints.",
      ],
    },
  ],
  code: `import random

secret = random.randint(1, 100)
low, high = 1, 100
count = 0

# The computer plays by guessing the middle.
while True:
    guess = (low + high) // 2
    count += 1
    if guess < secret:
        print(guess, "-> Higher number please")
        low = guess + 1
    elif guess > secret:
        print(guess, "-> Lower number please")
        high = guess - 1
    else:
        print(guess, "-> Correct in", count, "guesses")
        break`,
  quiz: [
    ask("What can `random.randint(1, 10)` give?", ["1 to 9", "1 to 10", "0 to 10"], 1, "Both ends are included."),
    ask("The secret is 30 and the guess is 60. Which hint fits?", ["Lower number please", "Higher number please", "Correct"], 0, "The secret is smaller than the guess."),
    ask("Which loop fits \"ask until the guess is right\"?", ["`if`", "`for` with one round", "`while`"], 2, "You do not know how many tries it will take."),
    ask("Which first guess is best for 1 to 100?", ["`1`", "`50`", "`100`"], 1, "The middle removes about half of the numbers."),
  ],
};

export default lesson;

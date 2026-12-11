import { ask } from "@/content/ask";

const lesson = {
  id: "snake-water-gun",
  title: "Project: Snake, water, gun",
  minutes: 15,
  body: [
    { definition: "A game for you against the computer. Each side picks snake, water or gun, and one choice beats another." },
    "It works like rock, paper, scissors. This project uses conditions, dictionaries, functions and the `random` module.",

    { heading: "The rules" },
    {
      table: [
        ["Choice", "Beats", "Because"],
        ["Snake", "Water", "The snake drinks the water"],
        ["Water", "Gun", "The water spoils the gun"],
        ["Gun", "Snake", "The gun shoots the snake"],
      ],
    },
    { graph: { nodes: { snake: [1, 0], water: [2, 1.4], gun: [0, 1.4] }, edges: [["snake", "water"], ["water", "gun"], ["gun", "snake"]], directed: true }, caption: "An arrow means: beats" },

    { heading: "The plan" },
    { flow: ["Computer picks", "You pick", "Compare", "Show the winner"] },

    { heading: "Syntax" },
    "These two tools do the new work.",
    { syntax: "import random\nrandom.choice(items)\n\nbeats = {choice: what_it_beats}" },
    {
      table: [
        ["Part", "What it means"],
        ["`random.choice(items)`", "Picks one item at random"],
        ["`beats[choice]`", "What that choice wins against"],
      ],
    },

    { heading: "Step 1: decide the winner" },
    "A dictionary holds the rules, so you do not need a long chain of `if` lines.",
    {
      code: `beats = {"snake": "water", "water": "gun", "gun": "snake"}

def winner(you, computer):
    if you == computer:
        return "Draw"
    if beats[you] == computer:
        return "You win"
    return "Computer wins"

print(winner("snake", "water"))
print(winner("snake", "gun"))
print(winner("gun", "gun"))`,
      output: "You win\nComputer wins\nDraw",
    },

    { heading: "Step 2: let the computer pick" },
    "The answer changes from run to run, so no output is shown.",
    {
      code: `import random

choices = ["snake", "water", "gun"]
print(random.choice(choices))`,
    },

    { heading: "Step 3: play with the keyboard" },
    "`input()` does not work on this site. Run this full game on your own computer.",
    { syntax: "import random\n\nbeats = {\"snake\": \"water\", \"water\": \"gun\", \"gun\": \"snake\"}\ncomputer = random.choice(list(beats))\nyou = input(\"snake, water or gun? \").strip().lower()\n\nif you not in beats:\n    print(\"Please type snake, water or gun.\")\nelif you == computer:\n    print(\"Draw. Both chose\", you)\nelif beats[you] == computer:\n    print(\"You win. Computer chose\", computer)\nelse:\n    print(\"You lose. Computer chose\", computer)" },

    { heading: "Common mistakes" },
    {
      list: [
        "Comparing `\"Snake\"` with `\"snake\"`. Use `.lower()` on what was typed.",
        "Reading `beats[you]` before checking the word. A wrong word gives a `KeyError`.",
        "Letting the computer's choice depend on yours. The game is then not fair.",
      ],
    },
    { note: "Build it in small steps and run it after each one." },

    { heading: "Practice" },
    {
      list: [
        "Play five rounds in a loop and count the wins of each side.",
        "Let the player type `quit` to stop the game.",
        "Add a fourth choice and write the new rules in the dictionary.",
      ],
    },
  ],
  code: `import random

beats = {"snake": "water", "water": "gun", "gun": "snake"}
# Put your moves here, then run.
my_moves = ["snake", "water", "gun"]
score = 0

for you in my_moves:
    computer = random.choice(list(beats))
    if you == computer:
        result = "draw"
    elif beats[you] == computer:
        result = "win"
        score += 1
    else:
        result = "lose"
    print(f"{you} vs {computer}: {result}")

print("Rounds won:", score)`,
  quiz: [
    ask("In this game, what does water beat?", ["Snake", "Gun", "Water"], 1, "Water spoils the gun."),
    ask("Which line picks a random item?", ["`random.choice(items)`", "`items.random()`", "`pick(items)`"], 0, "`choice` is in the `random` module."),
    ask("Why use a dictionary for the rules?", ["It makes the game random", "It reads the keyboard", "It replaces many `if` lines"], 2, "Each key says what it beats."),
    ask("The player types ` GUN `. What makes it `\"gun\"`?", ["`.upper()`", "`.strip().lower()`", "`.split()`"], 1, "It removes the spaces and makes the letters small."),
  ],
};

export default lesson;

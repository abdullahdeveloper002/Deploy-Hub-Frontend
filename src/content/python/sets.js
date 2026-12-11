import { ask } from "@/content/ask";

const lesson = {
  id: "sets",
  title: "Sets",
  minutes: 6,
  body: [
    { definition: "A set is a group of values with no repeats and no fixed order." },
    "If you add a value that is already there, nothing happens. Because there is no order, a set has no positions, so you cannot write `s[0]`.",

    { heading: "Syntax" },
    { syntax: "name = {first, second, third}\nempty = set()\nfirst_set & second_set" },
    {
      table: [
        ["Part", "What it means"],
        ["`{ }`", "Curly brackets around values make a set"],
        ["`set()`", "Makes an empty set, or a set from other items"],
        ["`&`", "An operator that works on two sets: items in both"],
      ],
    },

    { heading: "When to use a set" },
    {
      list: [
        "To remove repeated values from a list.",
        "To check quickly if something is already there.",
        "To compare two groups, for example who joined both classes.",
      ],
    },

    { heading: "Examples" },
    "A set keeps only one copy of each value. `sorted()` is used here to show the items in a known order.",
    {
      code: `votes = ["tea", "juice", "tea", "water", "tea"]
choices = set(votes)
print(len(choices))
print(sorted(choices))`,
      output: "3\n['juice', 'tea', 'water']",
    },
    "Add and remove values with set tools.",
    {
      code: `seen = set()
seen.add("A12")
seen.add("B07")
seen.add("A12")
seen.discard("Z99")
print(len(seen))
print("A12" in seen)`,
      output: "2\nTrue",
    },
    "Compare two groups.",
    {
      code: `maths = {"Abdullah", "Raj", "Lee"}
art = {"Lee", "Mia", "Abdullah"}

print(sorted(maths & art))
print(sorted(maths - art))
print(sorted(maths | art))`,
      output: "['Abdullah', 'Lee']\n['Raj']\n['Abdullah', 'Lee', 'Mia', 'Raj']",
    },

    { heading: "Set tools" },
    {
      table: [
        ["Code", "What it does"],
        ["`s.add(x)`", "Adds `x`"],
        ["`s.remove(x)`", "Removes `x`. Gives a `KeyError` if it is missing"],
        ["`s.discard(x)`", "Removes `x` if it is there. No error"],
        ["`a | b`", "Union: everything in either set"],
        ["`a & b`", "Intersection: only what is in both"],
        ["`a - b`", "Difference: in `a` but not in `b`"],
        ["`a ^ b`", "In one set but not in both"],
        ["`a <= b`", "`True` if every item of `a` is in `b`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `{}` for an empty set. That makes an empty dictionary. Use `set()`.",
        "Expecting the items to stay in the order you wrote them.",
        "Putting a list inside a set. This gives a `TypeError`, because a list can change.",
      ],
    },
    { note: "To remove repeats but keep the first order of a list, use `list(dict.fromkeys(items))`." },
  ],
  code: `numbers = [4, 1, 4, 2, 1, 4]
unique = set(numbers)

print("Different numbers:", sorted(unique))
print("How many:", len(unique))

even = {2, 4, 6}
print("In both:", sorted(unique & even))`,
  quiz: [
    ask("How do you make an empty set?", ["`{}`", "`set()`", "`[]`"], 1, "`{}` is an empty dictionary."),
    ask("What is `len({5, 5, 5, 6})`?", ["`2`", "`4`", "`1`"], 0, "Repeats are stored only once."),
    ask("Which operator finds items that are in both sets?", ["`|`", "`-`", "`&`"], 2, "`&` is intersection."),
    ask("Which method removes a value without an error if it is missing?", ["`remove()`", "`delete()`", "`discard()`"], 2, "`remove()` raises a `KeyError` for a missing value."),
  ],
};

export default lesson;

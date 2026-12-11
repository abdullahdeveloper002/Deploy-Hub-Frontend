import { ask } from "@/content/ask";

const lesson = {
  id: "lists",
  title: "Lists",
  minutes: 8,
  body: [
    { definition: "A list holds many values in order, under one name. You can change it after you make it." },
    "Lists are written with square brackets. Like strings, they count positions from `0`.",

    { heading: "Syntax" },
    { syntax: "items = [first, second, third]\nitems[index]\nitems.method(value)" },
    {
      table: [
        ["Part", "What it means"],
        ["`[ ]`", "Marks a list. `[]` alone is an empty list"],
        ["`,`", "Separates the items"],
        ["`items[index]`", "Reads or replaces the item at that position"],
        ["`.method(value)`", "Runs a list tool, such as `.append()`"],
      ],
    },

    { heading: "When to use a list" },
    {
      list: [
        "To keep many similar values, such as names or scores.",
        "When the order matters.",
        "When items will be added or removed while the program runs.",
      ],
    },

    { heading: "Examples" },
    "Read, replace and add items.",
    {
      code: `tasks = ["wash", "cook"]
tasks[0] = "sweep"
tasks.append("read")
print(tasks)
print(len(tasks))`,
      output: "['sweep', 'cook', 'read']\n3",
    },
    "`remove()` takes out a value. `pop()` takes out an item by position and gives it back.",
    {
      code: `queue = ["Abdullah", "Ben", "Cara", "Dan"]
queue.remove("Cara")
first = queue.pop(0)
print(first)
print(queue)`,
      output: "Abdullah\n['Ben', 'Dan']",
    },
    "`sorted()` makes a new sorted list. `sort()` changes the list itself.",
    {
      code: `scores = [40, 90, 65]
print(sorted(scores))
print(scores)
scores.sort(reverse=True)
print(scores)`,
      output: "[40, 65, 90]\n[40, 90, 65]\n[90, 65, 40]",
    },

    { heading: "List tools" },
    {
      table: [
        ["Code", "What it does"],
        ["`items.append(x)`", "Adds `x` at the end"],
        ["`items.insert(i, x)`", "Adds `x` at position `i`"],
        ["`items.extend(other)`", "Adds all items from `other`"],
        ["`items.remove(x)`", "Removes the first `x`"],
        ["`items.pop(i)`", "Removes and returns item `i`. Without `i`, the last one"],
        ["`items.sort()`", "Sorts the list itself"],
        ["`items.reverse()`", "Turns the list around"],
        ["`items.index(x)`", "The position of the first `x`"],
        ["`x in items`", "`True` if `x` is in the list"],
        ["`items[1:3]`", "A new list with items 1 and 2"],
      ],
    },

    { heading: "Copying a list" },
    "`b = a` does not copy a list. Both names refer to the same list. Use `a.copy()` or `a[:]` to get a separate one.",
    {
      code: `a = [1, 2]
b = a
c = a.copy()
a.append(3)
print(b)
print(c)`,
      output: "[1, 2, 3]\n[1, 2]",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `items = items.sort()`. `sort()` returns `None`, so the list is lost.",
        "Asking for a position that does not exist. This gives an `IndexError`.",
        "Calling `remove()` for a value that is not there. This gives a `ValueError`.",
      ],
    },
    { note: "`items[-1]` is a quick way to get the last item." },
  ],
  code: `basket = ["bread", "milk"]

basket.append("eggs")
basket.insert(0, "tea")

print(basket)
print("First:", basket[0])
print("Last:", basket[-1])
print("Number of items:", len(basket))
print("milk" in basket)`,
  quiz: [
    ask("Which method adds an item to the end?", ["`add()`", "`push()`", "`append()`"], 2, "Lists use `append()`."),
    ask("What is `[10, 20, 30][1]`?", ["`20`", "`10`", "`30`"], 0, "Position 0 is `10`, so position 1 is `20`."),
    ask("What does `items.sort()` return?", ["A new sorted list", "`None`", "The number of items"], 1, "It sorts the list in place and returns nothing."),
    ask("If `a = [1]`, `b = a`, then `a.append(2)`, what is `b`?", ["`[1]`", "`[2]`", "`[1, 2]`"], 2, "`a` and `b` are two names for the same list."),
  ],
};

export default lesson;

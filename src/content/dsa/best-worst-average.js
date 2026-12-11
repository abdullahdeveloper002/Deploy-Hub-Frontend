import { ask } from "@/content/ask";

const lesson = {
  id: "best-worst-average",
  title: "Best, worst and average case",
  minutes: 8,
  body: [
    { definition: "The best case is the input that needs the fewest steps. The worst case needs the most. The average (expected) case is what you can expect over all inputs." },
    "The same algorithm can be lucky or unlucky. Some days the bus is waiting for you. Some days you have just missed it. Most days are somewhere in between.",
    "To see this, compare two ways to search one sorted array.",
    { cells: [3, 9, 14, 27, 41, 56], caption: "A sorted array. The number under each box is its index." },

    { heading: "Two ways to search" },
    {
      list: [
        "One by one: start at the front and stop when you reach an item that is equal to or bigger than the target.",
        "Halving: look in the middle, then keep only the left half or the right half. Repeat.",
      ],
    },
    {
      table: [
        ["Case", "One by one", "Halving"],
        ["Best", "The first item: `O(1)`", "The middle item: `O(1)`"],
        ["Worst", "All `n` items: `O(n)`", "About `log n` looks: `O(log n)`"],
        ["Average", "About half the items: `O(n)`", "`O(log n)`"],
      ],
    },
    {
      bars: [
        ["One by one, best", 1],
        ["One by one, average", 500.5],
        ["One by one, worst", 1000],
        ["Halving, best", 1],
        ["Halving, average", 9],
        ["Halving, worst", 10],
      ],
      unit: "looks",
      caption: "Finding an item that is in a list of 1,000. Halving stays tiny.",
    },

    { heading: "What is log n?" },
    "`log n` is the number of times you can halve `n` items until one is left. `log 8` is 3 and `log 4` is 2.",
    { flow: ["8 items", "4 items", "2 items", "1 item"], caption: "Three halvings, so `log 8 = 3`." },

    { heading: "Syntax" },
    "For the average, add the steps of every possible case and divide by the number of cases.",
    { syntax: `average = (steps for case 1 + ... + steps for case k) / k` },
    {
      table: [
        ["Part", "What it means"],
        ["A case", "One possible input, such as one target to search for"],
        ["`k`", "The number of cases"],
        ["The result", "The steps you can expect, if every case is equally likely"],
      ],
    },
    "Working out an average can be hard, because you need to know how likely each input is. That is one reason people often use the worst case.",

    { heading: "Examples" },
    "Searching one by one: the first item takes 1 look and the last takes 6.",
    {
      code: `function looks(sorted, target) {
  let count = 0;
  for (const item of sorted) {
    count++;
    if (item >= target) break;
  }
  return count;
}

const list = [3, 9, 14, 27, 41, 56];
console.log(looks(list, 3));
console.log(looks(list, 56));
console.log(looks(list, 10));`,
      output: "1\n6\n3",
    },
    "This adds up the looks for all six items and divides by six.",
    {
      code: `const list = [3, 9, 14, 27, 41, 56];
let total = 0;

for (const target of list) total += list.indexOf(target) + 1;

console.log(total / list.length);`,
      output: "3.5",
    },
    "Halving the same list needs at most three looks.",
    {
      code: `function looks(sorted, target) {
  let low = 0;
  let high = sorted.length - 1;
  let count = 0;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    count++;
    if (sorted[mid] === target) break;
    if (sorted[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return count;
}

const list = [3, 9, 14, 27, 41, 56];
console.log(list.map((target) => looks(list, target)));`,
      output: "[2,3,1,3,2,3]",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Calling an algorithm fast because its best case is `O(1)`. Almost any search can be lucky once.",
        "Thinking the best case means a small input. It means the luckiest arrangement of an input of size `n`.",
        "Mixing up these cases with O, Ω and Θ. You can describe any case with any of the notations.",
      ],
    },

    { heading: "Practice" },
    {
      list: [
        "In `[3, 9, 14, 27, 41, 56]`, how many looks does each search need to find `56`?",
        "How many does each need to find `14`?",
      ],
    },
    "Answers: for `56`, one by one needs 6 and halving needs 3. For `14`, one by one needs 3 and halving needs 1.",
    { note: "When someone asks how fast an algorithm is and says nothing else, give the worst case." },
  ],
  code: `function oneByOne(sorted, target) {
  let looks = 0;
  for (const item of sorted) {
    looks++;
    if (item >= target) break;
  }
  return looks;
}

const list = [3, 9, 14, 27, 41, 56];
let total = 0;

for (const target of list) {
  console.log("target", target, "looks", oneByOne(list, target));
  total += oneByOne(list, target);
}

console.log("average:", total / list.length);`,
  quiz: [
    ask("You search a list one by one and the target is the first item. Which case is this?", ["Best case", "Worst case", "Average case"], 0, "It needs the fewest possible steps."),
    ask("What is `log 8` when we keep halving?", ["`8`", "`3`", "`4`"], 1, "8 becomes 4, then 2, then 1."),
    ask("How do you find an average case?", ["Take the biggest number of steps", "Take the smallest number of steps", "Add the steps of all cases and divide by the number of cases"], 2, "That is the mean over the cases."),
    ask("What is the worst case of halving search on `n` sorted items?", ["`O(log n)`", "`O(n)`", "`O(1)`"], 0, "Each look removes half of what is left."),
  ],
};

export default lesson;

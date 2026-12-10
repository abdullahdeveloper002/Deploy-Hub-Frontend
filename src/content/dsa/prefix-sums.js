import { ask } from "@/content/ask";

const lesson = {
  id: "prefix-sums",
  title: "Prefix sums",
  minutes: 4,
  body: [
    "A prefix sum list stores the total up to each position. After building it once, the sum of any range is a single subtraction.",
  ],
  code: `function buildPrefix(list) {
  const prefix = [0];
  for (const n of list) prefix.push(prefix[prefix.length - 1] + n);
  return prefix;
}

const sales = [4, 2, 7, 1, 3];
const prefix = buildPrefix(sales);
console.log(prefix);

const range = (from, to) => prefix[to + 1] - prefix[from];
console.log("days 1 to 3:", range(1, 3));`,
  quiz: [
    ask("After building, one range sum costs...", ["`O(1)`", "`O(n)`"], 0, "Just subtract two entries."),
    ask("Why does the list start with 0?", ["So ranges from the start work", "To sort it"], 0, "It is the total of nothing."),
  ],
};

export default lesson;

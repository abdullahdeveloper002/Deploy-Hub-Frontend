import { ask } from "@/content/ask";

const lesson = {
  id: "hash-maps",
  title: "Hash maps",
  minutes: 5,
  body: [
    "A hash map stores key and value pairs and finds a key in `O(1)` on average. In JavaScript, use `Map`.",
    "A common trick: remember what you have seen so you never need a second loop.",
  ],
  code: `// Which two positions add up to target?
function twoSum(numbers, target) {
  const seen = new Map(); // value -> position

  for (let i = 0; i < numbers.length; i++) {
    const need = target - numbers[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(numbers[i], i);
  }
  return null;
}

console.log(twoSum([2, 7, 11, 15], 9));
console.log(twoSum([3, 2, 4], 6));`,
  quiz: [
    ask("Average cost of looking up a key?", ["`O(1)`", "`O(n)`", "`O(n²)`"], 0, "The key is turned into a position directly."),
    ask("Why does `twoSum` need only one loop?", ["The array is small", "The map remembers earlier values", "It guesses"], 1, "Each lookup replaces a whole inner loop."),
  ],
};

export default lesson;

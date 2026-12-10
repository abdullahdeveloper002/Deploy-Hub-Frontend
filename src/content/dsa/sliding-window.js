import { ask } from "@/content/ask";

const lesson = {
  id: "sliding-window",
  title: "Sliding window",
  minutes: 5,
  body: [
    "A sliding window looks at a run of neighbouring items. Instead of adding the whole run again, add the new item and remove the old one.",
    "This turns an `O(n × k)` solution into `O(n)`.",
  ],
  code: `function maxSum(list, k) {
  let window = 0;
  for (let i = 0; i < k; i++) window += list[i];
  let best = window;

  for (let i = k; i < list.length; i++) {
    window += list[i] - list[i - k];
    best = Math.max(best, window);
  }
  return best;
}

console.log(maxSum([2, 1, 5, 1, 3, 2], 3));`,
  quiz: [
    ask("When the window slides, you...", ["add one item and remove one", "add every item again"], 0, "That is what saves time."),
    ask("Which problem suits it?", ["Largest sum of 3 neighbours", "Sorting a list"], 0, "The items must be next to each other."),
  ],
};

export default lesson;

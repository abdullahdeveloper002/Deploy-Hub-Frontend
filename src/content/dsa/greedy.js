import { ask } from "@/content/ask";

const lesson = {
  id: "greedy",
  title: "Greedy algorithms",
  minutes: 5,
  body: [
    "A greedy algorithm takes the best choice available right now and never goes back.",
    "It is fast and simple, but only correct for some problems.",
    { note: "With coins 1, 3 and 4, greedy makes 6 as 4+1+1. The best answer is 3+3." },
  ],
  code: `function change(amount, coins) {
  const used = [];
  for (const coin of coins) {
    while (amount >= coin) {
      amount -= coin;
      used.push(coin);
    }
  }
  return used;
}

console.log(change(87, [50, 20, 10, 5, 1]));
console.log(change(6, [4, 3, 1]));`,
  quiz: [
    ask("Does greedy undo choices?", ["Yes", "No"], 1, "It commits to each one."),
    ask("Is greedy always the best answer?", ["No, only for some problems", "Yes"], 0, "The coin example shows a failure."),
  ],
};

export default lesson;

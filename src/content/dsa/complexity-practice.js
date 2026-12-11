import { ask } from "@/content/ask";

const lesson = {
  id: "complexity-practice",
  title: "Practice: find the time complexity",
  minutes: 10,
  body: [
    { definition: "Finding the time complexity means working out how the number of steps in a piece of code grows as its input grows." },
    "Count the loops and calls. Add parts that run one after another. Multiply parts that are inside each other. Then drop constants and small terms.",
    { flow: ["Find n", "Count loops", "Add or multiply", "Drop extras"], caption: "Four steps for any piece of code." },

    { heading: "Syntax" },
    "These shapes appear again and again.",
    { syntax: `for (let i = 0; i < n; i++) {}        // O(n)
for (let i = 0; i < n; i++) {}        // then another: still O(n)

for (let i = 0; i < n; i++)
  for (let j = 0; j < n; j++) {}      // inside: O(n²)

for (let i = 1; i * i <= n; i++) {}   // O(√n)
for (let i = 1; i < n; i *= 2) {}     // O(log n)` },
    {
      table: [
        ["Shape", "Why"],
        ["Loops one after another", "Their steps are added"],
        ["A loop inside a loop", "Their steps are multiplied"],
        ["`i * i <= n`", "The loop stops when `i` reaches the square root of `n`"],
        ["`i *= 2`", "`i` doubles, so it passes `n` after about `log n` steps"],
      ],
    },

    { heading: "Practice" },
    "Try each one before you read the answers.",
    {
      list: [
        "1. One loop adds every item of an array. A second loop then multiplies every item. What is the time?",
        "2. A loop from 0 to `n` has another loop from 0 to `n` inside it. What is the time?",
        "3. `f(n)` stops if `n <= 0`. Otherwise it picks a random `i` from 0 to `n - 1` and returns `1 + f(i) + f(n - 1 - i)`. What is `f(6)`?",
        "4. Which are the same as `O(n)`: `O(n + p)` with `p < n / 9`, `O(9n - k)` with a fixed `k`, `O(n + 8 log n)`, `O(n + m²)`?",
        "5. A function adds up every value in a balanced binary search tree. It visits the left side, the node, then the right side. What is the time?",
        "6. A prime test tries divisors from 2 while `i * i <= n`. What is the time?",
        "7. The same test loops while `i * i < 10000` instead. What is the time?",
      ],
    },

    { heading: "Answers" },
    "1. `O(n)`. The two loops are added: `n + n = 2n`.",
    {
      code: `const list = [3, 5, 66];
let sum = 0;
let product = 1;
let steps = 0;

for (const n of list) { sum += n; steps++; }
for (const n of list) { product *= n; steps++; }

console.log(sum, product, steps);`,
      output: "74 990 6",
    },
    "2. `O(n²)`. The inner loop runs `n` times for each of the `n` outer steps.",
    {
      code: `const n = 10;
let steps = 0;

for (let i = 0; i < n; i++)
  for (let j = 0; j < n; j++) steps++;

console.log(steps);`,
      output: "100",
    },
    "3. `f(6)` is `6`, whatever the random numbers are. Each call with `n` above 0 handles one unit and shares the other `n - 1` between two calls. So the work is `O(n)`.",
    {
      code: `function f(n) {
  if (n <= 0) return 0;
  const i = Math.floor(Math.random() * n);
  return 1 + f(i) + f(n - 1 - i);
}

console.log(f(6));
console.log(f(100));`,
      output: "6\n100",
    },
    "4. The first three are `O(n)`: the extra parts are never bigger than `n`. The last is not, because `m` is a separate input that can be large.",
    {
      table: [
        ["Expression", "Same as `O(n)`?"],
        ["`O(n + p)` with `p < n / 9`", "Yes"],
        ["`O(9n - k)`", "Yes"],
        ["`O(n + 8 log n)`", "Yes"],
        ["`O(n + m²)`", "No"],
      ],
    },
    "5. `O(n)`, not `O(log n)`. The tree keeps its values in order, but to add them all you must visit every node once.",
    {
      code: `const root = { value: 5, left: { value: 3 }, right: { value: 8 } };

function sum(node) {
  if (!node) return 0;
  return sum(node.left) + node.value + sum(node.right);
}

console.log(sum(root));`,
      output: "16",
    },
    "6. `O(√n)`. For a prime near one million the loop runs only about 1,000 times.",
    {
      code: `function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

console.log(isPrime(9), isPrime(29), isPrime(1000003));`,
      output: "false true true",
    },
    "7. `O(1)`. The loop runs 98 times at most, however large `n` is. It also stops being a correct prime test for large `n`.",

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `i * i < n` in a prime test. It misses squares, so 9 would be called prime. Use `<=`.",
        "Calling every recursive function `O(log n)`. Count how many calls there are in total.",
        "Counting a loop with a fixed limit as `O(n)`.",
        "Dropping a second input such as `m`. Only drop a term when you know it is smaller.",
      ],
    },
    { note: "When you are not sure, add a counter to the code, run it with `n = 10`, `100` and `1000`, and see how the count grows." },
  ],
  code: `function countSteps(n) {
  let steps = 0;
  for (let i = 2; i * i <= n; i++) steps++;
  return steps;
}

for (const n of [100, 10000, 1000000]) {
  console.log("n =", n, "loop steps =", countSteps(n));
}`,
  quiz: [
    ask("Two separate loops over `n` items cost...", ["`O(n)`", "`O(n²)`", "`O(log n)`"], 0, "`2n` becomes `O(n)`."),
    ask("A loop runs while `i * i <= n`. What is its time?", ["`O(n)`", "`O(√n)`", "`O(n²)`"], 1, "`i` only needs to reach the square root of `n`."),
    ask("A loop always runs exactly 100 times, for any `n`. What is its time?", ["`O(n)`", "`O(log n)`", "`O(1)`"], 2, "The work does not grow with the input."),
    ask("What does it cost to add up all `n` values of a tree?", ["`O(n)`", "`O(log n)`"], 0, "Every node must be visited."),
  ],
};

export default lesson;

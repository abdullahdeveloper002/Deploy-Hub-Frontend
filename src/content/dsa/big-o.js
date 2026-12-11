import { ask } from "@/content/ask";

const lesson = {
  id: "big-o",
  title: "Big-O notation",
  minutes: 8,
  body: [
    { definition: "Big-O notation describes how the number of steps (or the amount of memory) an algorithm needs grows as its input gets bigger." },
    "Big-O describes how the work grows as the input gets bigger. It ignores small details and keeps the shape of the growth.",
    "The letter `n` stands for the size of the input, such as the number of items in an array. Big-O does not measure seconds, because seconds depend on the computer.",
    "The same algorithm can be lucky or unlucky. Searching a list can find the item first (best case) or last (worst case). When nothing else is said, a Big-O for an algorithm usually means the worst case.",

    { heading: "How to work out Big-O" },
    {
      list: [
        "Decide what `n` is. It is usually the number of items in the input.",
        "See how many times the main steps run when `n` grows. One loop over all the items runs them `n` times.",
        "Add the costs of parts that run one after another. Multiply the costs of parts that are inside each other.",
        "Remove constant numbers: `2n` steps is written `O(n)`.",
        "Keep only the fastest growing part: `n² + n` steps is written `O(n²)`.",
      ],
    },

    { heading: "Syntax" },
    { syntax: `// O(1): the same work for any size
const first = list[0];

// O(n): one loop
for (const item of list) { }

// O(n²): a loop inside a loop
for (const a of list) {
  for (const b of list) { }
}

// O(log n): cut the size in half each time
while (n > 1) n = Math.floor(n / 2);` },
    {
      table: [
        ["Part", "What it means"],
        ["`O( )`", "Read it as order of. It describes growth, not an exact count"],
        ["`n`", "The size of the input"],
        ["The text inside", "How the work grows when `n` grows"],
      ],
    },

    { heading: "When to use Big-O" },
    {
      list: [
        "To compare two ways of solving the same problem.",
        "To check whether code will still be fast when the data is large.",
        "To explain the cost of your solution, for example in a job interview.",
      ],
    },

    { heading: "Examples" },
    "One loop does `n` steps, but a loop inside a loop does `n × n` steps.",
    {
      code: `const n = 10;
let one = 0;
let nested = 0;

for (let i = 0; i < n; i++) one++;

for (let i = 0; i < n; i++)
  for (let j = 0; j < n; j++) nested++;

console.log(one, nested);`,
      output: "10 100",
    },
    "Halving is very fast. Even a million can only be halved a few times, which is why `O(log n)` grows so slowly.",
    {
      code: `function halvings(n) {
  let count = 0;
  while (n > 1) {
    n = Math.floor(n / 2);
    count++;
  }
  return count;
}

console.log(halvings(1000));
console.log(halvings(1000000));`,
      output: "9\n19",
    },
    "Two loops one after the other do `2n` steps. That is still `O(n)`, not `O(n²)`.",
    {
      code: `const list = [4, 8, 2, 6];
let total = 0;
let biggest = list[0];

for (const n of list) total += n;
for (const n of list) if (n > biggest) biggest = n;

console.log(total, biggest);`,
      output: "20 8",
    },

    { heading: "Time and space complexity" },
    "The table lists common growth rates from slowest growing (best) to fastest growing (worst). The step counts are rough.",
    {
      table: [
        ["Big-O", "Name", "Steps for n = 10", "Steps for n = 1000", "Example"],
        ["`O(1)`", "Constant", "1", "1", "Reading `arr[0]`"],
        ["`O(log n)`", "Logarithmic", "3", "10", "Binary search"],
        ["`O(n)`", "Linear", "10", "1,000", "One loop"],
        ["`O(n log n)`", "Linearithmic", "33", "10,000", "Merge sort"],
        ["`O(n²)`", "Quadratic", "100", "1,000,000", "A loop inside a loop"],
        ["`O(2^n)`", "Exponential", "1,024", "Far too many to finish", "Trying every subset"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Calling two separate loops `O(n²)`. Loops that are not nested are added, so the result is `O(n)`.",
        "Forgetting hidden loops. `includes`, `indexOf`, `slice` and `[...list]` can each go through the whole array.",
        "Thinking `O(1)` means instant. It means the cost does not grow with the input.",
        "Using `n` for two different inputs. A loop over one list inside a loop over another is `O(n × m)`.",
      ],
    },
    { note: "Run the example in the editor and compare how fast the two step counts grow." },
  ],
  code: `function steps(n) {
  let one = 0;
  for (let i = 0; i < n; i++) one++;

  let nested = 0;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) nested++;

  console.log(\`n=\${n}  one loop: \${one}  two loops: \${nested}\`);
}

steps(10);
steps(100);
steps(1000);`,
  quiz: [
    ask("What is the Big-O of one loop over n items?", ["`O(1)`", "`O(n)`", "`O(n²)`"], 1, "The work grows in step with n."),
    ask("Which grows the slowest?", ["`O(n)`", "`O(n²)`", "`O(log n)`"], 2, "`log n` barely grows even for huge inputs."),
    ask("A loop over n items is followed by a second loop over n items. What is the total?", ["`O(n)`", "`O(n²)`", "`O(log n)`"], 0, "Loops one after another are added: `2n`, which is `O(n)`."),
    ask("What can `list.includes(x)` cost for an array of n items?", ["`O(1)`", "`O(log n)`", "`O(n)`"], 2, "In the worst case it checks every item."),
  ],
};

export default lesson;

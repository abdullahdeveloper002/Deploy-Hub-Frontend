import { ask } from "@/content/ask";

const lesson = {
  id: "big-o",
  title: "Big-O notation",
  minutes: 5,
  body: [
    "Big-O describes how the work grows as the input gets bigger. It ignores small details and keeps the shape of the growth.",
    { table: [
        ["Big-O", "Name", "Example"],
        ["`O(1)`", "Constant", "Reading `arr[0]`"],
        ["`O(log n)`", "Logarithmic", "Binary search"],
        ["`O(n)`", "Linear", "One loop"],
        ["`O(n²)`", "Quadratic", "A loop inside a loop"],
    ] },
    { note: "Run the example and compare how fast the two step counts grow." },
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
  ],
};

export default lesson;

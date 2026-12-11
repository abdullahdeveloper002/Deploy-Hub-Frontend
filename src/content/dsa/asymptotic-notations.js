import { ask } from "@/content/ask";

const lesson = {
  id: "asymptotic-notations",
  title: "Big-O, Omega and Theta",
  minutes: 9,
  body: [
    { definition: "Asymptotic notations describe how a function, such as the running time of an algorithm, grows when `n` becomes very large." },
    "There are three common ones. Big-O gives an upper limit. Big Omega (Ω) gives a lower limit. Big Theta (Θ) gives both at the same time.",
    "In each one, `g(n)` is a simple shape such as `n` or `n²`. You may multiply it by a fixed number `c`, and you only care about `n` from some starting point `n0` onwards.",

    { heading: "The three definitions" },
    "Here `f(n)` is the running time. Each condition must be true for all `n ≥ n0`, with positive constants.",
    {
      table: [
        ["Notation", "It means `f` grows", "Condition"],
        ["`O(g(n))`", "No faster than `g`", "`0 ≤ f(n) ≤ c × g(n)`"],
        ["`Ω(g(n))`", "At least as fast as `g`", "`0 ≤ c × g(n) ≤ f(n)`"],
        ["`Θ(g(n))`", "As fast as `g`", "`c2 × g(n) ≤ f(n) ≤ c1 × g(n)`"],
      ],
    },

    { heading: "Syntax" },
    { syntax: `f(n) = O(g(n))   // upper limit (a ceiling)
f(n) = Ω(g(n))   // lower limit (a floor)
f(n) = Θ(g(n))   // both: the tight limit` },
    {
      table: [
        ["Part", "What it means"],
        ["`f(n)`", "The function you are describing"],
        ["`g(n)`", "The simple shape you compare it with"],
        ["`c`, `c1`, `c2`", "Fixed positive numbers"],
        ["`n0`", "The size from which the condition holds"],
      ],
    },

    { heading: "Seeing it on a graph" },
    "Take `f(n) = 3n + 5`. It is `Θ(n)`, because from `n = 5` on it stays between `3n` and `4n`.",
    {
      chart: {
        x: [1, 3, 5, 7, 9, 11],
        series: [
          ["4n", [4, 12, 20, 28, 36, 44]],
          ["3n + 5", [8, 14, 20, 26, 32, 38]],
          ["3n", [3, 9, 15, 21, 27, 33]],
        ],
        xLabel: "n",
        yLabel: "Steps",
      },
      caption: "Before `n = 5` the line `3n + 5` is above `4n`. From `n = 5` on it is held between the two, so `n0 = 5`.",
    },
    "`4n` is the ceiling, so `3n + 5` is `O(n)`. `3n` is the floor, so it is also `Ω(n)`. Having both makes it `Θ(n)`.",

    { heading: "Limits can be loose" },
    "A limit does not have to be close. A single loop is `O(n)`, and it is also `O(n²)`, because `n²` is an even higher ceiling.",
    "It works the other way for Ω. A function that is `Ω(n²)` is also `Ω(n)`, because `n` is an even lower floor. Θ cannot be loose.",

    { heading: "Which one to use" },
    {
      list: [
        "Θ says the most, because it fixes the growth from both sides.",
        "Big-O is the one you see most often. People usually mean the tight limit when they say it.",
        "So for a single loop over `n` items, answer `O(n)`, not `O(n²)`.",
        "Ω is useful to say that a task cannot be done with less than some amount of work.",
      ],
    },

    { heading: "Examples" },
    "This checks that `n² + n + 1` stays between `n²` and `3n²`.",
    {
      code: `const f = (n) => n * n + n + 1;

for (const n of [1, 10, 100]) {
  console.log(n * n, "<=", f(n), "<=", 3 * n * n);
}`,
      output: "1 <= 3 <= 3\n100 <= 111 <= 300\n10000 <= 10101 <= 30000",
    },
    "This finds the first `n` where `3n + 5` is no longer above `4n`.",
    {
      code: `let n = 1;
while (3 * n + 5 > 4 * n) n++;

console.log("n0 =", n);`,
      output: "n0 = 5",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Thinking Big-O means worst case. A notation describes growth. Best, worst and average are different inputs, covered in the next lesson.",
        "Saying a loose limit when you know the tight one.",
        "Forgetting that the condition only has to hold from `n0` on.",
        "Reading `c` as important. It can be any fixed positive number that works.",
      ],
    },

    { heading: "Practice" },
    {
      list: [
        "Show that `n² + n + 1` is `O(n³)`.",
        "Show that it is `Ω(n²)`.",
        "Show that it is `Θ(n²)`.",
      ],
    },
    "Answers, all with `n0 = 1`. For O: `n² + n + 1 ≤ 3n³`, so `c = 3`. For Ω: `n² ≤ n² + n + 1`, so `c = 1`. For Θ: `n² ≤ n² + n + 1 ≤ 3n²`, so `c2 = 1` and `c1 = 3`.",
    { note: "Remember it as: O is a ceiling, Ω is a floor, Θ is both." },
  ],
  code: `const f = (n) => 3 * n + 5;

for (let n = 1; n <= 8; n++) {
  const between = 3 * n <= f(n) && f(n) <= 4 * n;
  console.log("n =", n, "f =", f(n), "sandwiched:", between);
}`,
  quiz: [
    ask("Which notation gives an upper limit?", ["Big-O", "Big Omega", "Neither"], 0, "Big-O is the ceiling."),
    ask("Which notation gives both an upper and a lower limit?", ["Big-O", "Big Theta", "Big Omega"], 1, "Θ holds the function between two multiples of `g(n)`."),
    ask("`n² + n` is which of these?", ["`Θ(n)`", "`O(n)`", "`Θ(n²)`"], 2, "The `n²` part decides the growth."),
    ask("A function is `O(n)`. Is it also `O(n²)`?", ["Yes", "No"], 0, "An upper limit may be loose."),
  ],
};

export default lesson;

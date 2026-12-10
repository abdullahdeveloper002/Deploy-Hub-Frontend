import { ask } from "@/modules/learn/data/ask";

// Lessons run as plain JavaScript (output = console.log), except those marked
// `kind: "web"`, which run as a page.
const javascript = {
  id: "javascript",
  name: "JavaScript",
  tagline: "Make web pages do things",
  description: "From your first variable to functions, arrays, the DOM and async code.",
  lessons: [
    {
      id: "introduction",
      title: "Introduction to JavaScript",
      minutes: 3,
      body: [
        "JavaScript is the programming language of the web. It reacts to clicks, changes the page and talks to servers.",
        "`console.log()` prints a value. It is the quickest way to see what your code is doing.",
        { note: "Press Run. Lines that start with `//` are comments, which JavaScript ignores." },
      ],
      code: `// Print some messages
console.log("Hello, JavaScript!");
console.log(2 + 3);
console.log("2 + 3");`,
      quiz: [
        ask("What does console.log() do?", ["Saves a file", "Prints a value", "Ends the program"], 1, "It writes to the console."),
        ask("How do you write a comment?", ["// like this", "<!-- like this -->", "# like this"], 0, "// starts a one-line comment."),
      ],
    },
    {
      id: "variables",
      title: "Variables",
      minutes: 4,
      body: [
        "A variable is a named box for a value. Use `const` when the name will not be reassigned and `let` when it will.",
        "You may see `var` in old code. Prefer `const` and `let`: they only exist inside the block where you declare them.",
      ],
      code: `const name = "Ada";
let score = 10;

score = score + 5;

console.log(name);
console.log(score);
console.log(\`\${name} has \${score} points\`);`,
      quiz: [
        ask("Which keyword allows reassigning?", ["const", "let", "fixed"], 1, "const cannot be reassigned."),
        ask("What are backtick strings good for?", ["Putting values inside text with ${}", "Making text bold", "Comments"], 0, "They are called template literals."),
      ],
    },
    {
      id: "data-types",
      title: "Data types",
      minutes: 4,
      body: [
        "The main types are string, number, boolean, `undefined`, `null` and object (arrays are objects too). `typeof` tells you the type.",
        { note: "Use `===` to compare. It checks the value and the type, while `==` converts types and can surprise you." },
      ],
      code: `console.log(typeof "hello");
console.log(typeof 42);
console.log(typeof true);
console.log(typeof undefined);

console.log(5 === "5"); // false: number vs string
console.log(5 == "5");  // true: converted first
console.log("5" + 1);   // "51"
console.log("5" - 1);   // 4`,
      quiz: [
        ask("What is typeof \"42\"?", ["number", "string", "text"], 1, "Quotes make it a string."),
        ask("Which comparison is safer?", ["==", "=", "==="], 2, "=== does not convert types."),
      ],
    },
    {
      id: "conditions",
      title: "Conditions",
      minutes: 4,
      body: [
        "`if`, `else if` and `else` run code only when something is true.",
        "For a short either-or, the ternary operator `condition ? a : b` fits on one line.",
        "`&&` means and, `||` means or, `!` means not.",
      ],
      code: `const hour = 14;

if (hour < 12) {
  console.log("Good morning");
} else if (hour < 18) {
  console.log("Good afternoon");
} else {
  console.log("Good evening");
}

const open = hour >= 9 && hour < 17;
console.log(open ? "Open" : "Closed");`,
      quiz: [
        ask("What does && mean?", ["or", "and", "not"], 1, "Both sides must be true."),
        ask("What is 3 > 2 ? \"yes\" : \"no\"?", ["\"yes\"", "\"no\"", "true"], 0, "The condition is true, so the first value."),
      ],
    },
    {
      id: "loops",
      title: "Loops",
      minutes: 5,
      body: [
        "A loop repeats code. A `for` loop has a start, a condition and a step. `for...of` walks through a list.",
        { note: "Make sure the condition eventually becomes false. An endless loop is stopped here after a few seconds." },
      ],
      code: `for (let i = 1; i <= 5; i++) {
  console.log("Count", i);
}

const fruits = ["apple", "banana", "mango"];
for (const fruit of fruits) {
  console.log(fruit);
}

let n = 3;
while (n > 0) {
  console.log("n is", n);
  n--;
}`,
      quiz: [
        ask("How many times does i < 3 run, starting at 0?", ["2", "3", "4"], 1, "For i = 0, 1 and 2."),
        ask("Which loop walks through a list's values?", ["for...of", "for...in", "do...if"], 0, "for...in walks through keys instead."),
      ],
    },
    {
      id: "functions",
      title: "Functions",
      minutes: 5,
      body: [
        "A function is a reusable piece of code. It takes parameters and can `return` a result.",
        "Arrow functions are a shorter way to write them: `(a, b) => a + b`.",
      ],
      code: `function greet(name = "friend") {
  return "Hello, " + name;
}

const add = (a, b) => a + b;

console.log(greet("Sam"));
console.log(greet());
console.log(add(4, 6));`,
      quiz: [
        ask("What does return do?", ["Prints a value", "Sends a value back and stops the function", "Restarts the function"], 1, "Code after return does not run."),
        ask("What does (x) => x * 2 return for 4?", ["4", "6", "8"], 2, "It doubles the input."),
      ],
    },
    {
      id: "arrays",
      title: "Arrays",
      minutes: 6,
      body: [
        "An array is an ordered list. Positions start at 0.",
        { table: [["Method", "Does"], ["`push` / `pop`", "Add or remove at the end"], ["`map`", "Make a new array by changing each item"], ["`filter`", "Keep the items that pass a test"], ["`reduce`", "Combine everything into one value"]] },
      ],
      code: `const numbers = [3, 8, 1, 9];

console.log(numbers[0]);
console.log(numbers.length);

numbers.push(5);
console.log(numbers);

console.log(numbers.map((n) => n * 2));
console.log(numbers.filter((n) => n > 4));
console.log(numbers.reduce((total, n) => total + n, 0));`,
      quiz: [
        ask("What is the index of the first item?", ["1", "0", "-1"], 1, "Arrays count from zero."),
        ask("Which keeps only some items?", ["map", "filter", "push"], 1, "filter keeps items where the test is true."),
      ],
    },
    {
      id: "objects",
      title: "Objects",
      minutes: 5,
      body: [
        "An object groups values under named keys. Read them with a dot, `user.name`, or brackets, `user[\"name\"]`.",
        "Destructuring pulls values out into variables in one line.",
      ],
      code: `const user = {
  name: "Ada",
  skills: ["math", "code"],
  hello() {
    return "Hi, I'm " + this.name;
  },
};

console.log(user.name);
console.log(user.hello());

const { name, skills } = user;
console.log(name, skills.length);
console.log(Object.keys(user));`,
      quiz: [
        ask("How do you read the name key of user?", ["user->name", "user.name", "user:name"], 1, "Use a dot or brackets."),
        ask("What is a function inside an object called?", ["A method", "A key", "A loop"], 0, "hello() above is a method."),
      ],
    },
    {
      id: "dom",
      title: "The DOM",
      minutes: 6,
      kind: "web",
      body: [
        "The DOM is the page as JavaScript sees it: a tree of elements you can read and change.",
        { list: ["`document.querySelector()` finds an element", "`textContent` changes its text", "`addEventListener()` reacts to clicks and typing"] },
      ],
      code: `<h2 id="title">You clicked 0 times</h2>
<button id="more">Click me</button>

<script>
  let count = 0;
  const title = document.querySelector("#title");

  document.querySelector("#more").addEventListener("click", () => {
    count++;
    title.textContent = "You clicked " + count + " times";
  });
</script>`,
      quiz: [
        ask("Which finds an element by CSS selector?", ["document.find()", "document.querySelector()", "document.select()"], 1, "It returns the first match."),
        ask("How do you react to a click?", ["addEventListener(\"click\", fn)", "onPress(fn)", "click = fn"], 0, "You pass the function to run."),
      ],
    },
    {
      id: "async",
      title: "Async code and promises",
      minutes: 6,
      body: [
        "Some work takes time, such as loading data. JavaScript does not stop and wait; it carries on and comes back later.",
        "A promise stands for a result that will arrive. `await` pauses an `async` function until it does.",
      ],
      code: `const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function makeTea() {
  console.log("Boiling water...");
  await wait(500);
  console.log("Steeping...");
  await wait(500);
  console.log("Tea is ready!");
}

makeTea();
console.log("This prints before the tea is ready.");`,
      quiz: [
        ask("Where can you use await like this?", ["Inside an async function", "Inside any if", "Only in HTML"], 0, "async functions can await promises."),
        ask("What is a promise?", ["A kind of loop", "A result that arrives later", "A comment"], 1, "It either resolves or rejects."),
      ],
    },
  ],
};

export default javascript;

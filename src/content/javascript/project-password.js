import { ask } from "@/content/ask";

const lesson = {
  id: "project-password",
  title: "Project: Password generator",
  minutes: 15,
  kind: "web",
  body: [
    { definition: "A password generator makes a random password. This one always includes at least one lowercase letter, one capital letter and one special character." },
    "You put the work into a class called `Password`, so the practice is about classes, strings and random numbers.",
    { flow: ["One from each group", "Fill up to the length", "Shuffle", "Show"], caption: "How the password is built" },

    { heading: "Syntax" },
    { syntax: "class Password {\n  constructor(length) {\n    this.length = length;\n  }\n  create() { }\n}\n\nnew Password(12).create();" },
    {
      table: [
        ["Part", "What it means"],
        ["`class Password`", "The plan for a password maker"],
        ["`constructor(length)`", "Stores how long the password must be"],
        ["`create()`", "Builds and returns one password"],
        ["`new Password(12)`", "A maker for 12 characters"],
      ],
    },

    { heading: "Plan" },
    {
      list: [
        "Keep three strings: lowercase, capitals and special characters.",
        "Take one character from each, so every group is present.",
        "Add characters from all groups until the length is reached.",
        "Shuffle, so the first three are not always in the same order.",
      ],
    },

    { heading: "The logic first" },
    "The password is random, so test the rules and not the exact text.",
    {
      code: `const pick = (text) => text[Math.floor(Math.random() * text.length)];

class Password {
  static lower = "abcdefghijklmnopqrstuvwxyz";
  static upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  static special = "!@#$%^&*?";

  constructor(length = 12) {
    this.length = Math.max(length, 3);
  }

  create() {
    const { lower, upper, special } = Password;
    const all = lower + upper + special;
    const chars = [pick(lower), pick(upper), pick(special)];

    while (chars.length < this.length) chars.push(pick(all));
    return chars.sort(() => Math.random() - 0.5).join("");
  }
}

const password = new Password(10).create();

console.log(password.length);
console.log(/[a-z]/.test(password), /[A-Z]/.test(password));
console.log(/[!@#$%^&*?]/.test(password));`,
      output: "10\ntrue true\ntrue",
    },

    { heading: "Make it better" },
    {
      list: [
        "Add digits as a fourth group.",
        "Let the visitor choose the length.",
        "Add a button that copies the password.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Picking every character from one big string. A group can then be missing.",
        "Allowing a length of less than 3, which cannot hold all the groups.",
        "Using `Math.random` for real accounts. It is not made for secrets.",
      ],
    },
    { note: "For real passwords use `crypto.getRandomValues`, or better still, a password manager. `Math.random` is fine for practice." },
  ],
  code: `<h3>Password generator</h3>
<label>Length <input id="length" type="number" value="12" min="3" max="40"></label>
<button id="make">Make password</button>
<p><code id="out"></code></p>

<script>
  const pick = (text) => text[Math.floor(Math.random() * text.length)];

  class Password {
    static lower = "abcdefghijklmnopqrstuvwxyz";
    static upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    static special = "!@#$%^&*?";

    constructor(length = 12) {
      this.length = Math.max(length, 3);
    }

    create() {
      const { lower, upper, special } = Password;
      const all = lower + upper + special;
      const chars = [pick(lower), pick(upper), pick(special)];

      while (chars.length < this.length) chars.push(pick(all));
      return chars.sort(() => Math.random() - 0.5).join("");
    }
  }

  function show() {
    const length = Number(document.querySelector("#length").value);
    document.querySelector("#out").textContent = new Password(length).create();
  }

  document.querySelector("#make").addEventListener("click", show);
  show();
</script>`,
  quiz: [
    ask("How do you make sure there is a capital letter?", ["Hope that one is picked", "Pick one from the capitals first", "Make the password longer"], 1, "Take one from every group before filling up."),
    ask("What does `static` mean for `Password.lower`?", ["It belongs to the class itself", "It cannot be read", "Each password has its own copy"], 0, "You read it as `Password.lower`."),
    ask("What does `Math.max(length, 3)` do?", ["Never lets the length go above 3", "Rounds the length", "Never lets the length go below 3"], 2, "It gives the larger of the two."),
    ask("Why shuffle at the end?", ["To make it longer", "So the group order is not predictable", "To remove special characters"], 1, "Without it the first three would always follow the same pattern."),
  ],
};

export default lesson;

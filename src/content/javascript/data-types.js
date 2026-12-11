import { ask } from "@/content/ask";

const lesson = {
  id: "data-types",
  title: "Data types",
  minutes: 6,
  body: [
    { definition: "A data type is the kind of a value, such as text or a number. The type decides what you can do with the value." },
    "The main types are `string`, `number`, `boolean`, `undefined`, `null` and `object` (arrays are objects too). Two more, `bigint` and `symbol`, are less common. `typeof` tells you the type.",
    "All types except `object` are called primitives. A primitive is a single simple value.",

    { heading: "Syntax" },
    { syntax: "typeof value\n\nNumber(value)\nString(value)\nBoolean(value)" },
    {
      table: [
        ["Part", "What it means"],
        ["`typeof`", "Gives the type of a value as a string, such as `\"number\"`"],
        ["`Number(value)`", "Turns a value into a number"],
        ["`String(value)`", "Turns a value into text"],
        ["`Boolean(value)`", "Turns a value into `true` or `false`"],
      ],
    },

    { heading: "When to check or convert a type" },
    {
      list: [
        "Text typed into a form is always a string. Convert it before doing maths.",
        "A function may need to check that it received the right kind of value.",
        "When a result looks strange, `typeof` helps you find the cause.",
      ],
    },

    { heading: "Examples" },
    "A variable has no fixed type. The type belongs to the value.",
    {
      code: `let value = "hello";
console.log(typeof value);
value = 42;
console.log(typeof value);`,
      output: "string\nnumber",
    },
    "`+` joins strings, so convert text into numbers before you add it.",
    {
      code: `const first = "2";
const second = "3";
console.log(first + second);
console.log(Number(first) + Number(second));`,
      output: "23\n5",
    },
    "`undefined` means no value was given. `null` means you chose to leave it empty.",
    {
      code: `let city;
const winner = null;
console.log(city);
console.log(winner);`,
      output: "undefined\nnull",
    },

    { heading: "Types and typeof results" },
    {
      table: [
        ["Example value", "Type", "What typeof gives"],
        ["`\"hi\"`", "string", "`\"string\"`"],
        ["`3.5`", "number", "`\"number\"`"],
        ["`10n`", "bigint (very large whole number)", "`\"bigint\"`"],
        ["`true`", "boolean", "`\"boolean\"`"],
        ["`undefined`", "undefined", "`\"undefined\"`"],
        ["`null`", "null", "`\"object\"` (an old bug in the language)"],
        ["`Symbol()`", "symbol", "`\"symbol\"`"],
        ["`{ a: 1 }`", "object", "`\"object\"`"],
        ["`[1, 2]`", "object (array)", "`\"object\"`"],
        ["`() => {}`", "object (function)", "`\"function\"`"],
      ],
    },

    { heading: "True and false values" },
    "In a condition, every value counts as true or false. Only a few count as false: `false`, `0`, `-0`, `0n`, `\"\"`, `null`, `undefined` and `NaN`. Everything else counts as true, even `\"0\"` and an empty array.",

    { heading: "Common mistakes" },
    {
      list: [
        "Using `typeof` to find arrays. It says `\"object\"`, so use `Array.isArray(value)`.",
        "Adding a number to text by accident: `\"5\" + 1` gives `\"51\"`.",
        "Checking for `null` with `typeof`. Write `value === null` instead.",
      ],
    },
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
    ask("What is `typeof \"42\"`?", ["`number`", "`string`", "`text`"], 1, "Quotes make it a string."),
    ask("Which comparison is safer?", ["`==`", "`=`", "`===`"], 2, "`===` does not convert types."),
    ask("What does `Array.isArray([1, 2])` give?", ["`\"array\"`", "`false`", "`true`"], 2, "It is the reliable way to check for an array."),
    ask("Which of these values counts as false?", ["`\"\"`", "`\"false\"`", "`[]`"], 0, "An empty string is false. Any text with characters in it is true."),
  ],
};

export default lesson;

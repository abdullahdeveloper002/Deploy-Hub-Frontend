import { ask } from "@/content/ask";

const lesson = {
  id: "stacks",
  title: "Stacks",
  minutes: 5,
  body: [
    "A stack is last in, first out, like a pile of plates. You push onto the top and pop from the top.",
    "Stacks power undo buttons, the browser's back button and function calls.",
  ],
  code: `// Are the brackets balanced?
function isBalanced(text) {
  const stack = [];
  const pairs = { ")": "(", "]": "[", "}": "{" };

  for (const char of text) {
    if ("([{".includes(char)) stack.push(char);
    else if (char in pairs && stack.pop() !== pairs[char]) return false;
  }
  return stack.length === 0;
}

console.log(isBalanced("{[()]}"));
console.log(isBalanced("(]"));
console.log(isBalanced("(("));`,
  quiz: [
    ask("What order does a stack use?", ["First in, first out", "Last in, first out", "Sorted"], 1, "The newest item leaves first."),
    ask("Which removes the top item?", ["`pop`", "`push`", "`shift`"], 0, "`shift` removes from the other end."),
  ],
};

export default lesson;

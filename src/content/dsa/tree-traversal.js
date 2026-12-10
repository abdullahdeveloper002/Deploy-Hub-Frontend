import { ask } from "@/content/ask";

const lesson = {
  id: "tree-traversal",
  title: "Tree traversal",
  minutes: 5,
  body: [
    "Traversal means visiting every node. The order decides what you get.",
    { table: [
        ["Order", "Visits"],
        ["Pre-order", "Node, left, right"],
        ["In-order", "Left, node, right"],
        ["Post-order", "Left, right, node"],
    ] },
    "In a binary search tree, in-order gives the values sorted.",
  ],
  code: `const tree = {
  value: 8,
  left: { value: 3, left: { value: 1 }, right: { value: 6 } },
  right: { value: 10 },
};

function inOrder(node, out = []) {
  if (!node) return out;
  inOrder(node.left, out);
  out.push(node.value);
  inOrder(node.right, out);
  return out;
}

console.log(inOrder(tree));`,
  quiz: [
    ask("Which order sorts a search tree?", ["In-order", "Pre-order"], 0, "Left (smaller), node, right (larger)."),
    ask("Traversal visits...", ["only the leaves", "every node"], 1, "Each node is seen once."),
  ],
};

export default lesson;

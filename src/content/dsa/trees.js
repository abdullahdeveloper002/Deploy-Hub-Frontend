import { ask } from "@/content/ask";

const lesson = {
  id: "trees",
  title: "Binary search trees",
  minutes: 7,
  body: [
    "A tree starts at a root, and each node can have children. In a binary search tree, smaller values go left and larger values go right.",
    "Visiting left, then the node, then right (in-order) gives the values sorted.",
  ],
  code: `function insert(node, value) {
  if (!node) return { value, left: null, right: null };
  if (value < node.value) node.left = insert(node.left, value);
  else node.right = insert(node.right, value);
  return node;
}

function inOrder(node, out = []) {
  if (!node) return out;
  inOrder(node.left, out);
  out.push(node.value);
  inOrder(node.right, out);
  return out;
}

let root = null;
for (const v of [50, 30, 70, 20, 40, 60]) root = insert(root, v);

console.log(inOrder(root));`,
  quiz: [
    ask("Where do smaller values go?", ["Left", "Right", "At the root"], 0, "Larger values go right."),
    ask("In-order traversal gives values in what order?", ["Random", "Sorted", "Reversed"], 1, "Left, node, right."),
  ],
};

export default lesson;

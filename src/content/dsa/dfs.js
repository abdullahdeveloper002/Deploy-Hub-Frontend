import { ask } from "@/content/ask";

const lesson = {
  id: "dfs",
  title: "Depth-first search",
  minutes: 5,
  body: [
    "DFS follows one path as far as it can, then goes back and tries the next. It uses recursion or a stack.",
    "It is useful for finding whether a path exists and for exploring every possibility.",
  ],
  code: `const graph = { A: ["B", "C"], B: ["D"], C: ["E"], D: [], E: [] };

function dfs(node, seen = new Set()) {
  if (seen.has(node)) return seen;
  seen.add(node);
  for (const next of graph[node]) dfs(next, seen);
  return seen;
}

console.log([...dfs("A")]);`,
  quiz: [
    ask("DFS goes...", ["deep first, then back", "level by level"], 0, "Level by level is BFS."),
    ask("Which can replace the recursion?", ["A stack", "A hash map only"], 0, "A stack remembers where to return."),
  ],
};

export default lesson;

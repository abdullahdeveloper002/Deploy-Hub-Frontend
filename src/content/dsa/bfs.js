import { ask } from "@/content/ask";

const lesson = {
  id: "bfs",
  title: "Breadth-first search",
  minutes: 5,
  body: [
    "BFS visits a graph level by level: first all neighbours, then their neighbours. It uses a queue.",
    "In a graph without weights, it finds the shortest path.",
  ],
  code: `const graph = { A: ["B", "C"], B: ["D"], C: ["D"], D: ["E"], E: [] };

function bfs(start) {
  const queue = [start];
  const seen = new Set([start]);
  const order = [];

  while (queue.length) {
    const node = queue.shift();
    order.push(node);
    for (const next of graph[node]) {
      if (!seen.has(next)) {
        seen.add(next);
        queue.push(next);
      }
    }
  }
  return order;
}

console.log(bfs("A"));`,
  quiz: [
    ask("Which structure does BFS use?", ["A queue", "A stack"], 0, "First in, first out keeps the levels in order."),
    ask("Why keep a `\"seen\"` set?", ["To avoid visiting twice", "To sort the nodes"], 0, "Without it, loops never end."),
  ],
};

export default lesson;

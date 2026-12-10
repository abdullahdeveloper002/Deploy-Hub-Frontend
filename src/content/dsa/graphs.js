import { ask } from "@/content/ask";

const lesson = {
  id: "graphs",
  title: "Graphs",
  minutes: 5,
  body: [
    "A graph is a set of points (nodes) joined by lines (edges). Maps, friends and web links are all graphs.",
    "A common way to store one is an adjacency list: for each node, the list of its neighbours.",
  ],
  code: `const graph = {};

function connect(a, b) {
  (graph[a] ??= []).push(b);
  (graph[b] ??= []).push(a);
}

connect("A", "B");
connect("A", "C");
connect("B", "D");

console.log(graph);
console.log("neighbours of A:", graph.A);`,
  quiz: [
    ask("What does an adjacency list store?", ["Each node's neighbours", "Only the node count"], 0, "It is compact when there are few edges."),
    ask("In a two-way graph, adding A-B updates...", ["only A", "both A and B"], 1, "The line goes both ways."),
  ],
};

export default lesson;

// Where to draw the nodes of a tree or a graph (see components/Diagram.js).
// A node is { x, y, width, label }, with x and y at its middle.

// The block kinds that are drawn as a picture.
export const DIAGRAM_KINDS = ["flow", "cells", "layers", "bars", "tree", "graph", "chart"];

const nodeWidth = (label) => Math.max(34, label.length * 8.5 + 18);

const GAP = 12;
const LEVEL = 58;
const EDGE = 18; // from a node's middle to just outside it

// `tree` is a value, or [value, ...children]; a child of null leaves its place
// empty, so a left child and a right child look different.
export function layoutTree(tree) {
  const labels = [];
  (function collect(node) {
    if (node === null) return;
    const [value, ...children] = Array.isArray(node) ? node : [node];
    labels.push(String(value));
    children.forEach(collect);
  })(tree);
  const slot = Math.max(...labels.map(nodeWidth)) + GAP;

  const nodes = [];
  const lines = [];
  let leaves = 0;
  let depth = 0;
  // Places a node over the middle of its children and returns its x.
  (function place(node, level) {
    if (node === null) return { x: slot * leaves++ + slot / 2, empty: true };
    const [value, ...children] = Array.isArray(node) ? node : [node];
    depth = Math.max(depth, level);
    const placed = children.map((child) => place(child, level + 1));
    const x = placed.length ? (placed[0].x + placed.at(-1).x) / 2 : slot * leaves++ + slot / 2;
    const y = level * LEVEL + EDGE;
    for (const child of placed) {
      if (!child.empty) lines.push([x, y + 17, child.x, y + LEVEL - 17]);
    }
    const label = String(value);
    nodes.push({ x, y, width: nodeWidth(label), label });
    return { x };
  })(tree, 0);

  return { nodes, lines, width: slot * leaves, height: depth * LEVEL + EDGE * 2 };
}

const COLUMN = 90;
const ROW = 76;

// `graph.nodes` maps a label to its [column, row]; `graph.edges` lists
// [from, to] or [from, to, weight].
export function layoutGraph({ nodes, edges }) {
  const list = Object.entries(nodes).map(([label, [column, row]]) => ({
    label,
    width: nodeWidth(label),
    x: column * COLUMN,
    y: row * ROW,
  }));
  const left = Math.min(...list.map((n) => n.x - n.width / 2)) - 2;
  const top = Math.min(...list.map((n) => n.y)) - EDGE;
  for (const node of list) {
    node.x -= left;
    node.y -= top;
  }

  const byLabel = Object.fromEntries(list.map((n) => [n.label, n]));
  const lines = edges.map(([from, to, weight]) => {
    const a = byLabel[from];
    const b = byLabel[to];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    // Cut the line off at the edge of each node, so an arrow head is not hidden.
    const trim = (node) => Math.min((node.width / 2 + 1) / Math.abs(dx), EDGE / Math.abs(dy), 0.45);
    const start = trim(a);
    const end = trim(b);
    return { x1: a.x + dx * start, y1: a.y + dy * start, x2: b.x - dx * end, y2: b.y - dy * end, weight };
  });

  return {
    nodes: list,
    edges: lines,
    width: Math.max(...list.map((n) => n.x + n.width / 2)) + 2,
    height: Math.max(...list.map((n) => n.y)) + EDGE,
  };
}

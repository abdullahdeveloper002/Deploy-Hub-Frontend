// Server only: see modules/learn/data/courses.js.
import "server-only";
import css from "@/content/css";
import dsa from "@/content/dsa";
import git from "@/content/git";
import html from "@/content/html";
import javascript from "@/content/javascript";
import python from "@/content/python";
import react from "@/content/react";

// Every course, in the order they are offered. To add one: make a folder like
// the others and list it here (and give it an icon in CourseIcon.js).
//
// Lesson text, in each lesson file: a string is a paragraph (words in `backticks`
// show as code); { heading }, { definition: "..." }, { syntax: "..." } (the general
// shape), { code, output } (an example; `output` is optional), { list: [...] },
// { note: "..." } and { table: [head, ...rows] } do what they say. Quiz text takes `backticks` too.
//
// Pictures (modules/learn/components/Diagram.js), each with an optional `caption`:
//   { flow: ["HTML", "CSS"] }            boxes joined by arrows
//   { cells: [5, 8], mark: [0], under }  a row of boxes (array, stack, queue)
//   { layers: ["margin", "border"] }     boxes inside boxes, outside one first
//   { bars: [["Linear", 100]], unit }    bars to compare numbers
//   { tree: ["ul", "li", "li"], mark }   [value, ...children]; null = empty place
//   { graph: { nodes: { A: [0, 0] }, edges: [["A", "B", 4]], directed, mark } }
//   { commits: { lanes: ["main", "feature"], nodes: { A: [0, 0], B: [1, 1] }, edges: [["A", "B"]],
//                 mark, ghost, labels: { B: "HEAD" } } }   a Git history: a lane per branch
//   { flow: [...], via: ["git add"], mark: [2] }   flow can name what is on each arrow
//   { chart: { x, series: [["O(n)", values]], xLabel, yLabel } }  up to 5 lines
//
// A block of code can name its language: { code, language: "text" } is plain and
// { code, language: "ignore" } is a .gitignore file. The Git course has no code
// editor (`playground: false` on the course) and its lessons need no `code`.
//
// A lesson reads: definition, short explanation, syntax with its parts, usage,
// examples, reference table, common mistakes, tip.
const courses = [html, css, javascript, react, python, dsa, git];

export default courses;

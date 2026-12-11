import css from "@/content/css";
import dsa from "@/content/dsa";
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
// A lesson reads: definition, short explanation, syntax with its parts, usage,
// examples, reference table, common mistakes, tip.
const courses = [html, css, javascript, react, python, dsa];

export default courses;

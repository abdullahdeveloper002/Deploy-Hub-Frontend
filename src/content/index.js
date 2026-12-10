import css from "@/content/css";
import dsa from "@/content/dsa";
import html from "@/content/html";
import javascript from "@/content/javascript";

// Every course, in the order they are offered. To add one: make a folder like
// the others and list it here (and give it an icon in CourseIcon.js).
//
// Lesson text, in each lesson file: a string is a paragraph (words in `backticks`
// show as code); { heading }, { code } (an example), { list: [...] },
// { note: "..." } and { table: [head, ...rows] } do what they say. Quiz text takes `backticks` too.
const courses = [html, css, javascript, dsa];

export default courses;

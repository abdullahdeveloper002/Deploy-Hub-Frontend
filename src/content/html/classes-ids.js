import { ask } from "@/content/ask";

const lesson = {
  id: "classes-ids",
  title: "Classes and ids",
  minutes: 4,
  body: [
    "A `class` names a group of elements. An `id` names one single element on the page.",
    "CSS and JavaScript use these names to find elements. In CSS a class starts with `.` and an id with `#`.",
    { note: "One element can have several classes, separated by spaces." },
  ],
  code: `<style>
  .note { color: #2f6b4f; }
  #title { text-transform: uppercase; }
  .big { font-size: 1.4rem; }
</style>

<h2 id="title">Only one of me</h2>
<p class="note">First note</p>
<p class="note big">Second note, with two classes</p>`,
  quiz: [
    ask("How many elements may share one `id`?", ["One", "Any number"], 0, "An `id` must be unique on the page."),
    ask("How do you select a class in CSS?", ["`#name`", "`.name`"], 1, "A dot means class, `#` means id."),
  ],
};

export default lesson;

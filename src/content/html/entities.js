import { ask } from "@/content/ask";

const lesson = {
  id: "entities",
  title: "Entities and symbols",
  minutes: 3,
  body: [
    "Some characters have a special meaning in HTML. To show them, write an entity.",
    { table: [
        ["Entity", "Shows"],
        ["`&lt;`", "`<`"],
        ["`&gt;`", "`>`"],
        ["`&amp;`", "`&`"],
        ["`&nbsp;`", "a space that does not break"],
        ["`&copy;`", "`©`"],
    ] },
  ],
  code: `<p>Write a tag as text: &lt;p&gt;</p>
<p>Fish &amp; chips &copy; 2026</p>
<p>10&nbsp;km stays together.</p>`,
  quiz: [
    ask("How do you show a `<` sign safely?", ["`&lt;`", "`&gt;`"], 0, "`lt` means \"less than\"."),
    ask("What does `&amp;` show?", ["`@`", "`&`"], 1, "`amp` is short for ampersand."),
  ],
};

export default lesson;

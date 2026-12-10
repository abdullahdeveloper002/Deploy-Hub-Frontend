import { ask } from "@/content/ask";

const lesson = {
  id: "formatting",
  title: "Text formatting",
  minutes: 4,
  body: [
    "HTML has tags that give words a meaning, not only a look.",
    { list: [
        "`<strong>` important, `<em>` stressed",
        "`<mark>` highlighted, `<small>` fine print",
        "`<del>` removed, `<ins>` added",
        "`<sub>` lower, `<sup>` raised",
        "`<blockquote>` a quote, `<pre>` keeps spaces and new lines",
    ] },
  ],
  code: `<p>Water is H<sub>2</sub>O and 2<sup>3</sup> is 8.</p>
<p>Price: <del>$20</del> <ins>$15</ins></p>
<p><mark>Remember this</mark> <small>(fine print)</small></p>
<blockquote>Learn by doing.</blockquote>
<pre>Spaces    are
   kept here.</pre>`,
  quiz: [
    ask("Which tag keeps spaces as typed?", ["`<pre>`", "`<p>`"], 0, "Inside `<pre>`, spaces and new lines are shown as written."),
    ask("Which tag raises text, as in 2³?", ["`<sub>`", "`<sup>`"], 1, "`sup` is superscript, `sub` is subscript."),
  ],
};

export default lesson;

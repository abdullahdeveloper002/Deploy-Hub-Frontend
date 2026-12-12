import { ask } from "@/content/ask";

const lesson = {
  id: "formatting",
  title: "Text formatting",
  minutes: 8,
  body: [
    { definition: "Formatting elements mark a few words, or a block of text, as something special. The browser usually shows them in a different style." },
    "Many of these tags give words a meaning, not only a look. A screen reader or a search engine can use that meaning.",

    {
      compare: [
        {
          title: "Tags that give meaning",
          tone: "good",
          lines: [
            "`<strong>` important words",
            "`<em>` words with stress",
            "`<mark>` highlighted for reference",
            "`<del>` and `<ins>` removed and added text"
          ]
        },
        {
          title: "Tags that only change the look",
          tone: "plain",
          lines: [
            "`<b>` draws the eye, nothing more",
            "`<i>` words in another voice or mood",
            "`<u>` words that carry a mark, such as a misspelling"
          ]
        }
      ],
      caption: "Prefer the tags on the left when the words matter. Screen readers and search engines can use that meaning."
    },
    "`<b>`, `<i>` and `<u>` also exist. `<b>` draws the eye to words without saying they are more important, such as a product name. `<i>` marks words in a different voice, such as a foreign phrase. `<u>` underlines words for another reason, such as showing a spelling mistake.",

    { heading: "Syntax" },
    { syntax: "<tagname>words to mark</tagname>" },
    {
      table: [
        ["Part", "What it means"],
        ["`<tagname>`", "A formatting tag such as `<strong>` or `<mark>`"],
        ["`words to mark`", "Only these words get the meaning"],
        ["`</tagname>`", "Ends the marked part"],
      ],
    },

    { heading: "When to use formatting" },
    {
      list: [
        "To warn the reader or point out something important.",
        "To show a change, such as an old price and a new one.",
        "To write units, powers and chemical formulas.",
        "To show a quotation or a piece of computer code.",
      ],
    },

    { heading: "Examples" },
    "Bold, italic and underlined words, in that order.",
    { code: `<p><b>This is bold</b>, <i>this is italic</i> and <u>this is underlined</u>.</p>` },
    "The old price is shown crossed out and the new price underlined.",
    { code: `<p>Ticket: <del>$12</del> <ins>$9</ins></p>` },
    "`<sup>` raises text and `<sub>` lowers it. The browser shows 5 m² and CO₂.",
    { code: `<p>The room is 5 m<sup>2</sup>. Plants take in CO<sub>2</sub>.</p>` },
    "A chemical equation needs `<sub>`. `&rarr;` draws the arrow.",
    { code: `<p>C + O<sub>2</sub> &rarr; CO<sub>2</sub></p>` },
    "A browser joins extra spaces and new lines into one space. Inside `<pre>` they are shown exactly as you typed them.",
    {
      code: `<pre>
Shopping list
  - milk
  - bread       2 loaves
</pre>`,
    },
    "`<blockquote>` holds a long quote and `<code>` marks computer code. The quote is shown indented.",
    {
      code: `<blockquote>
  <p>Practice a little every day.</p>
</blockquote>
<p>Type <code>npm start</code> to begin.</p>`,
    },

    { heading: "Formatting elements" },
    {
      table: [
        ["Element", "Meaning", "Usual look"],
        ["`<strong>`", "Important", "Bold"],
        ["`<em>`", "Stressed", "Italic"],
        ["`<b>`", "Draws attention", "Bold"],
        ["`<i>`", "A different voice", "Italic"],
        ["`<u>`", "Marked for another reason", "Underlined"],
        ["`<mark>`", "Highlighted", "Yellow background"],
        ["`<small>`", "Fine print", "Smaller text"],
        ["`<del>`", "Removed text", "Crossed out"],
        ["`<ins>`", "Added text", "Underlined"],
        ["`<sub>`", "Below the line", "Small and low"],
        ["`<sup>`", "Above the line", "Small and high"],
        ["`<code>`", "Computer code", "Letters of equal width"],
        ["`<blockquote>`", "A long quotation", "Indented block"],
        ["`<q>`", "A short quotation in a line", "Quote marks added"],
        ["`<pre>`", "Text kept as typed", "Spaces and new lines kept"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `<blockquote>` only to indent text. Use it for real quotations.",
        "Typing quote marks inside `<q>`. The browser already adds them.",
        "Thinking tags are ignored inside `<pre>`. They still work, so write `&lt;` to show a `<` sign.",
        "Using `<del>` to hide private text. Anyone can still read it.",
        "Using `<u>` to stress words. Readers think underlined text is a link.",
        "Using `<big>`. It was removed from HTML. Use the CSS `font-size` property to make text larger. `<small>` is still fine.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "Write C + O\u2082 \u2192 CO\u2082 yourself, without copying the example.",
        "Write one sentence that uses `<b>`, `<i>` and `<mark>`.",
        "Show a short poem inside `<pre>` and see what happens to the spaces.",
      ],
    },
    { note: "Pick the tag for its meaning. If you only want a different look, use CSS." },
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
    ask("Which tag highlights text?", ["`<ins>`", "`<mark>`", "`<small>`"], 1, "`<mark>` highlights words, usually in yellow."),
    ask("Which tag is for a short quotation inside a sentence?", ["`<pre>`", "`<blockquote>`", "`<q>`"], 2, "`<q>` is for short quotes and adds the quote marks."),
  ],
};

export default lesson;

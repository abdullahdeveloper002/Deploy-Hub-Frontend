import { ask } from "@/content/ask";

const lesson = {
  id: "text",
  title: "Headings and text",
  minutes: 8,
  body: [
    { definition: "Headings are the titles of a page and its parts. Paragraphs are blocks of ordinary text." },
    "Headings run from `<h1>` (the most important) to `<h6>`. Use one `<h1>` for the title of the page, then `<h2>` for its sections and `<h3>` for parts inside a section.",
    "Text goes in `<p>` elements. The browser shows several spaces or new lines in your file as a single space. To split text, use separate elements.",

    { heading: "Syntax" },
    { syntax: "<h1>Heading text</h1>\n<p>Paragraph text.</p>" },
    {
      table: [
        ["Part", "What it means"],
        ["`<h1>`", "Starts a heading. The number, from 1 to 6, is its level"],
        ["`<p>`", "Starts a paragraph"],
        ["`</h1>`, `</p>`", "End the heading or the paragraph"],
      ],
    },

    { heading: "When to use headings and paragraphs" },
    {
      list: [
        "To split a long page into parts that are easy to scan.",
        "To give an outline. Screen reader users often jump from heading to heading.",
        "To keep each idea in its own paragraph.",
      ],
    },

    { heading: "Examples" },
    "Levels show which part belongs to which. The browser shows each lower level a little smaller.",
    {
      code: `<h1>Cooking guide</h1>
<h2>Breakfast</h2>
<h3>Eggs</h3>
<p>Eggs are quick to cook.</p>`,
    },
    "All six levels, one after another. Each one is smaller than the one before.",
    {
      code: `<h1>Heading 1</h1>
<h2>Heading 2</h2>
<h3>Heading 3</h3>
<h4>Heading 4</h4>
<h5>Heading 5</h5>
<h6>Heading 6</h6>`,
    },
    {
      bars: [["h1", 32], ["h2", 24], ["h3", 18.72], ["h4", 16], ["h5", 13.28], ["h6", 10.72]],
      unit: "px",
      caption: "The usual default text size of each heading. CSS can change it.",
    },
    "`<br>` starts a new line inside one paragraph, which is useful for an address or a poem.",
    { code: `<p>12 Green Street<br>Springfield</p>` },
    "`<strong>` marks important words and `<em>` stresses a word. The browser shows them bold and italic.",
    { code: `<p><strong>Warning:</strong> the floor is <em>very</em> wet.</p>` },

    { heading: "Text elements" },
    {
      table: [
        ["Element", "What it does"],
        ["`<h1>` to `<h6>`", "Six levels of heading"],
        ["`<p>`", "A paragraph"],
        ["`<br>`", "A line break. It has no closing tag"],
        ["`<hr>`", "A change of topic, drawn as a line. It has no closing tag"],
        ["`<strong>`", "Important text"],
        ["`<em>`", "Stressed text"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using a heading only to make text big or bold. Use CSS for the look.",
        "Jumping from `<h1>` straight to `<h4>`. Go down one level at a time.",
        "Adding many `<br>` tags to make space. Use CSS margins instead.",
        "Pressing Enter in your file and expecting a new line on the page.",
        "Putting a heading inside a paragraph. The browser ends the paragraph before the heading.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "Make a page with a tab title, a main heading and a sub-heading. Which tags did you use?",
        "Write a short poem. Use `<br>` for each new line and `<hr>` between two verses.",
      ],
    },
    { note: "Read only the headings of your page. They should give a clear summary of it." },
  ],
  code: `<h1>The main title</h1>
<h2>A section</h2>
<p>Some <strong>important</strong> and some <em>emphasised</em> words.</p>
<h2>Another section</h2>
<p>First line<br>Second line</p>`,
  quiz: [
    ask("Which heading is the most important?", ["`<h6>`", "`<h1>`", "`<head>`"], 1, "`<h1>` is the top-level heading. `<head>` is not a heading at all."),
    ask("Which tag marks important text?", ["`<strong>`", "`<big>`", "`<br>`"], 0, "`<strong>` says the words matter, and browsers show them bold."),
    ask("What does the browser show for several spaces in a row inside a `<p>`?", ["All of them", "One space", "A new line"], 1, "Extra spaces and new lines are joined into one space."),
    ask("Which heading level should usually come under an `<h2>`?", ["`<h1>`", "`<h6>`", "`<h3>`"], 2, "Go down one level at a time."),
  ],
};

export default lesson;

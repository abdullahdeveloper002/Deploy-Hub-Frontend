import { ask } from "@/content/ask";

const lesson = {
  id: "quotations",
  title: "Quotations",
  minutes: 5,
  body: [
    { definition: "Quotation elements mark words that come from another person or another source." },
    "A short quote sits inside a sentence and uses `<q>`. A long quote stands on its own and uses `<blockquote>`. The browser adds quote marks around `<q>` and normally indents a `<blockquote>`.",
    "`<cite>` marks the title of a work, such as a book, a film or an article. It is for the title, not for the name of a person.",

    {
      compare: [
        {
          title: "q",
          lines: [
            "A short quote inside a sentence",
            "The browser adds the quote marks"
          ]
        },
        {
          title: "blockquote",
          lines: [
            "A long quote that stands on its own",
            "Shown as an indented block"
          ]
        },
        {
          title: "cite",
          lines: [
            "The title of a work",
            "A book, a film or an article, not a person"
          ]
        }
      ],
      caption: "Three elements for three jobs. Choose by the length and the purpose of the words."
    },

    { heading: "Syntax" },
    {
      syntax: `<p>She said <q>short quote</q>.</p>

<blockquote cite="https://example.com/page">
  <p>Long quote.</p>
</blockquote>`,
    },
    {
      table: [
        ["Part", "What it means"],
        ["`<q>`", "A short quote inside a line of text"],
        ["`<blockquote>`", "A long quote in its own block"],
        ["`cite=\"...\"`", "The web address the quote comes from. The page does not show it"],
        ["`<p>`", "A paragraph inside the long quote"],
      ],
    },

    { heading: "When to use quotation elements" },
    {
      list: [
        "To repeat the exact words that someone said or wrote.",
        "To show a customer review or a line from an interview.",
        "To name the book, film or article you are talking about, with `<cite>`.",
      ],
    },

    { heading: "Examples" },
    "A short quote in a sentence. Do not type the quote marks, because the browser adds them.",
    { code: `<p>The sign says <q>Please close the gate</q> in red letters.</p>` },
    "A long quote with two paragraphs. The browser moves the whole block in from the sides.",
    {
      code: `<blockquote>
  <p>We planted the first tree on a rainy morning.</p>
  <p>Ten years later, the whole street was green.</p>
</blockquote>`,
    },
    "To show who said it, put the quote in a `<figure>` and the source in a `<figcaption>`. The source then stays with the quote but is not part of it.",
    {
      code: `<figure>
  <blockquote>
    <p>Bread teaches you to wait.</p>
  </blockquote>
  <figcaption>Amara Obi, in <cite>The Slow Kitchen</cite></figcaption>
</figure>`,
    },

    { heading: "Quotation elements and attributes" },
    {
      table: [
        ["Name", "Kind", "What it does"],
        ["`<blockquote>`", "Element", "Holds a long quotation"],
        ["`<q>`", "Element", "Holds a short quotation in a line"],
        ["`<cite>`", "Element", "Names a work. Usually shown in italic"],
        ["`cite`", "Attribute", "Gives the address of the source on `<q>` or `<blockquote>`"],
        ["`<figure>`", "Element", "Keeps a quote together with its caption"],
        ["`<figcaption>`", "Element", "Says who or what the quote comes from"],
      ],
    },
    "The `<cite>` element and the `cite` attribute share a name but do different jobs. The element is visible text. The attribute is a hidden address.",

    { heading: "Common mistakes" },
    {
      list: [
        "Typing quote marks inside `<q>`. The reader then sees two sets.",
        "Using `<blockquote>` only to indent text. Use CSS `margin` or `padding` for that.",
        "Expecting the `cite` attribute to show a link. Add an `<a>` link if readers need the source.",
        "Putting the name of the speaker inside the `<blockquote>`, where it looks like part of the quote.",
      ],
    },
    { note: "Quote words exactly as they were said. If you use your own words, write normal text without a quotation element." },
  ],
  code: `<p>My coach always says <q>Start small</q>.</p>

<figure>
  <blockquote>
    <p>A garden does not grow in one day. Neither does a skill.</p>
  </blockquote>
  <figcaption>From <cite>Notes for New Gardeners</cite></figcaption>
</figure>`,
  quiz: [
    ask("Which element is for a short quote inside a sentence?", ["`<blockquote>`", "`<cite>`", "`<q>`"], 2, "`<q>` stays in the line and gets quote marks."),
    ask("What goes inside the `<cite>` element?", ["The title of a work", "The whole quotation", "A web address that stays hidden"], 0, "`<cite>` names a work, such as a book or a film."),
    ask("What does the `cite` attribute on `<blockquote>` show on the page?", ["A link under the quote", "Nothing", "The address in italic"], 1, "The address is in the code, but the browser does not display it."),
    ask("Where should the name of the speaker go?", ["In a `<figcaption>` outside the quote", "Inside the `<blockquote>`", "In the `<head>`"], 0, "The name is not part of the quoted words."),
  ],
};

export default lesson;

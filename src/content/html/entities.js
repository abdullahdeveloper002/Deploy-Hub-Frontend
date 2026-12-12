import { ask } from "@/content/ask";

const lesson = {
  id: "entities",
  title: "Entities and symbols",
  minutes: 5,
  body: [
    { definition: "An entity, also called a character reference, is a code that stands for one character, such as `&lt;` for `<`." },
    "Some characters have a special meaning in HTML. A `<` starts a tag and `&` starts an entity. To show them as text, write an entity.",
    "An entity starts with `&` and ends with `;`. It can use a name or a number.",

    {
      compare: [
        {
          title: "You type",
          code: true,
          lines: [
            "&lt;",
            "&amp;",
            "&copy;",
            "&nbsp;"
          ]
        },
        {
          title: "The browser shows",
          tone: "good",
          lines: [
            "<",
            "&",
            "©",
            "A space that never breaks the line"
          ]
        }
      ],
      caption: "Each entity turns into one character on the page."
    },

    { heading: "Syntax" },
    { syntax: "&name;\n&#number;\n&#xhexnumber;" },
    {
      table: [
        ["Part", "What it means"],
        ["`&`", "Starts the entity"],
        ["`name`", "A short name, such as `copy`"],
        ["`#number`", "The Unicode number of the character"],
        ["`#x`", "Says the number is written in hexadecimal"],
        ["`;`", "Ends the entity"],
      ],
    },

    { heading: "When to use entities" },
    {
      list: [
        "To show `<` and `&` as text, for example in a lesson about code.",
        "To keep two words on the same line with `&nbsp;`.",
        "To type a symbol that is not on your keyboard.",
      ],
    },

    { heading: "Examples" },
    "The browser shows `<b>` as text instead of making words bold.",
    { code: `<p>Use &lt;b&gt; for bold.</p>` },
    "`&nbsp;` is a non-breaking space. The number and its unit never end up on two lines.",
    { code: `<p>The park is 5&nbsp;km away.</p>` },
    "A name, a number and a hexadecimal number can give the same character. All three show ©.",
    { code: `<p>&copy; &#169; &#xA9;</p>` },

    { heading: "Common entities" },
    {
      table: [
        ["Entity", "Shows"],
        ["`&lt;`", "`<`"],
        ["`&gt;`", "`>`"],
        ["`&amp;`", "`&`"],
        ["`&quot;`", "`\"`"],
        ["`&apos;`", "`'`"],
        ["`&nbsp;`", "a space that does not break"],
        ["`&copy;`", "`©`"],
        ["`&reg;`", "`®`"],
        ["`&euro;`", "`€`"],
        ["`&pound;`", "`£`"],
        ["`&times;`", "`×`"],
        ["`&rarr;`", "`→`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Leaving out the `;` at the end.",
        "Changing the capital letters of a name. `&Copy;` does not work, but `&copy;` does.",
        "Using many `&nbsp;` to push text sideways. Use CSS for spacing.",
      ],
    },
    { note: "With `<meta charset=\"utf-8\">` you can type most symbols and emoji straight into your file. You mainly need entities for `<` and `&`." },
  ],
  code: `<p>Write a tag as text: &lt;p&gt;</p>
<p>Fish &amp; chips &copy; 2026</p>
<p>10&nbsp;km stays together.</p>`,
  quiz: [
    ask("How do you show a `<` sign safely?", ["`&lt;`", "`&gt;`"], 0, "`lt` means \"less than\"."),
    ask("What does `&amp;` show?", ["`@`", "`&`"], 1, "`amp` is short for ampersand."),
    ask("What is `&nbsp;` for?", ["A new line", "A space where the line must not break", "A tab"], 1, "It keeps the words on both sides together."),
    ask("Which character ends an entity?", ["`:`", "`&`", "`;`"], 2, "An entity starts with `&` and ends with `;`."),
  ],
};

export default lesson;

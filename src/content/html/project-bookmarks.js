import { ask } from "@/content/ask";

const lesson = {
  id: "project-bookmarks",
  title: "Project: bookmarks page",
  minutes: 12,
  body: [
    { definition: "A bookmarks page is your own start page: a list of the websites you use most, each as a link." },
    "This project practises links, lists and page structure. Each link opens in a new tab, so your start page stays open.",
    { flow: ["Open your page", "Click a bookmark", "Site opens in a new tab"], caption: "What the finished page does." },

    { heading: "Syntax" },
    { syntax: "<a href=\"https://example.com\" target=\"_blank\" rel=\"noopener\">Example</a>" },
    {
      table: [
        ["Part", "What it means"],
        ["`href`", "The full address, with `https://`"],
        ["`target=\"_blank\"`", "Opens the link in a new tab"],
        ["`rel=\"noopener\"`", "Stops the new tab from controlling your page"],
      ],
    },

    { heading: "Steps" },
    {
      list: [
        "Create `bookmarks.html` with a title and one `<h1>`.",
        "Write down the 5 websites you use most.",
        "Put each one in an `<li>` inside a list.",
        "Give every link a name that says where it goes.",
        "Add `target=\"_blank\"` to each link and test them all.",
      ],
    },

    { heading: "Examples" },
    "A picture can be a bookmark too. Put the `<img>` inside the link and let `alt` name the site.",
    {
      code: `<a href="https://www.wikipedia.org" target="_blank" rel="noopener">
  <img src="wikipedia.png" alt="Wikipedia" width="80">
</a>`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Leaving out `https://`. The browser then looks for a file on your own computer or site.",
        "Link text such as \"link 1\". Use the name of the site.",
        "Putting the `<a>` straight inside `<ul>`. Each link goes in an `<li>`.",
      ],
    },

    { heading: "Practice" },
    {
      list: [
        "Replace the links below with your own 5 websites.",
        "Group them under two headings, such as Study and Fun.",
        "Add a favicon so you can spot the tab.",
      ],
    },
    { note: "The practice window here does not open new tabs. Save the code as an `.html` file and open it to test the links." },
  ],
  code: `<h1>Muhammad Abdullah's bookmarks</h1>
<ul>
  <li><a href="https://developer.mozilla.org" target="_blank" rel="noopener">MDN Web Docs</a></li>
  <li><a href="https://www.wikipedia.org" target="_blank" rel="noopener">Wikipedia</a></li>
  <li><a href="https://www.google.com" target="_blank" rel="noopener">Google</a></li>
  <li><a href="https://www.youtube.com" target="_blank" rel="noopener">YouTube</a></li>
  <li><a href="https://github.com" target="_blank" rel="noopener">GitHub</a></li>
</ul>`,
  quiz: [
    ask("Which attribute opens a link in a new tab?", ["`new=\"tab\"`", "`target=\"_blank\"`", "`src=\"_blank\"`"], 1, "`target` says where the link opens."),
    ask("Which address leads to another website?", ["`wikipedia.org`", "`https://www.wikipedia.org`"], 1, "Without `https://` it is read as a file name."),
    ask("What should each list link be inside?", ["`<li>`", "`<td>`", "`<head>`"], 0, "A list holds its items in `<li>`."),
    ask("What names a site when the link is only a picture?", ["`width`", "The image's `alt` text", "The `<h1>`"], 1, "Screen readers read `alt` as the link's name."),
  ],
};

export default lesson;

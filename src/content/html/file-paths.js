import { ask } from "@/content/ask";

const lesson = {
  id: "file-paths",
  title: "File paths",
  minutes: 6,
  body: [
    { definition: "A file path is the address of a file. It tells the browser where to find an image, a page or another file." },
    "A relative path starts from the folder of the page you are on. An absolute address is the full address, including `https://` and the name of the website.",
    "A path that starts with `/` is called a root-relative path. It starts from the top folder of the website.",

    { heading: "Syntax" },
    { syntax: "folder/file.ext\n../file.ext\n/folder/file.ext\nhttps://example.com/folder/file.ext" },
    {
      table: [
        ["Part", "What it means"],
        ["`folder/`", "Go into this folder"],
        ["`../`", "Go up one folder"],
        ["`/` at the start", "Start at the top of the website"],
        ["`file.ext`", "The file name and its ending, such as `cat.jpg`"],
      ],
    },

    { heading: "When to use each kind" },
    {
      list: [
        "Relative paths for your own files. The site still works after you move the whole folder.",
        "Root-relative paths for files that many pages share, such as a logo.",
        "Absolute addresses for files and pages on other websites.",
      ],
    },

    { heading: "Examples" },
    "Imagine a website with these folders and files.",
    {
      code: `website/
  index.html
  images/
    cat.jpg
  pages/
    about.html`,
    },
    { tree: ["website", "index.html", ["images", "cat.jpg"], ["pages", "about.html"]], caption: "The same folders drawn as a tree." },
    "In `index.html`, the picture is inside the `images` folder next to the page.",
    { code: `<img src="images/cat.jpg" alt="A cat">` },
    "In `pages/about.html`, you must first go up one folder with `../` and then into `images`.",
    {
      code: `<img src="../images/cat.jpg" alt="A cat">
<a href="../index.html">Back to the home page</a>`,
    },

    "Links and pictures follow the same rules. From `index.html`, this link reaches the page in the `pages` folder.",
    { code: `<a href="pages/about.html">About us</a>` },

    { heading: "Path types" },
    {
      table: [
        ["Path", "Meaning"],
        ["`photo.jpg`", "In the same folder"],
        ["`images/photo.jpg`", "In the images folder"],
        ["`../photo.jpg`", "One folder up"],
        ["`../../photo.jpg`", "Two folders up"],
        ["`/images/photo.jpg`", "From the top of the website"],
        ["`https://example.com/a.jpg`", "On another website"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Wrong capital letters. Many web servers treat `Cat.jpg` and `cat.jpg` as two different files.",
        "Using a path from your own computer, such as `C:\\Users\\me\\cat.jpg`. Visitors do not have that file.",
        "Writing `\\` between folders. Web addresses use `/`.",
        "Starting with `/` while opening the page straight from your computer. The top is then your disk, not your website folder.",
        "Using spaces in file names. A name such as `my-cat.jpg` is safer.",
      ],
    },
    { note: "Prefer relative paths for your own files, and keep file names in small letters." },
  ],
  code: `<p>Same folder: <code>about.html</code></p>
<p>Inside a folder: <code>pages/about.html</code></p>
<p>One level up: <code>../index.html</code></p>`,
  quiz: [
    ask("What does `../` mean?", ["Go one folder up", "Start at the website's top"], 0, "Each `../` climbs one folder."),
    ask("Which is an absolute address?", ["`images/a.jpg`", "`https://example.com/a.jpg`"], 1, "It includes the full address of the website."),
    ask("From `pages/about.html`, which path reaches `images/cat.jpg` at the top of the site?", ["`images/cat.jpg`", "`pages/images/cat.jpg`", "`../images/cat.jpg`"], 2, "Go up out of `pages` first, then into `images`."),
    ask("What does a `/` at the start of a path mean?", ["Start at the top of the website", "Look in the same folder", "Go to another website"], 0, "It is a root-relative path."),
  ],
};

export default lesson;

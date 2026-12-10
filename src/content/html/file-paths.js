import { ask } from "@/content/ask";

const lesson = {
  id: "file-paths",
  title: "File paths",
  minutes: 4,
  body: [
    "A file path tells the browser where to find a file, such as an image or another page.",
    { table: [
        ["Path", "Meaning"],
        ["`photo.jpg`", "In the same folder"],
        ["`images/photo.jpg`", "In the images folder"],
        ["`../photo.jpg`", "One folder up"],
        ["`/images/photo.jpg`", "From the top of the website"],
        ["`https://example.com/a.jpg`", "On another website"],
    ] },
    { note: "Prefer relative paths for your own files, so the site still works after you move it." },
  ],
  code: `<p>Same folder: <code>about.html</code></p>
<p>Inside a folder: <code>pages/about.html</code></p>
<p>One level up: <code>../index.html</code></p>`,
  quiz: [
    ask("What does `../` mean?", ["Go one folder up", "Start at the website's top"], 0, "Each `../` climbs one folder."),
    ask("Which is an absolute address?", ["`images/a.jpg`", "`https://example.com/a.jpg`"], 1, "It includes the full address of the website."),
  ],
};

export default lesson;

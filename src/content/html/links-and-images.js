import { ask } from "@/content/ask";

const lesson = {
  id: "links-and-images",
  title: "Links and images",
  minutes: 5,
  body: [
    "A link is an `<a>` tag, and its `href` attribute says where it goes. An image is an `<img>` tag with a `src` attribute.",
    "Always give an image an `alt` text. It is read aloud by screen readers and shown if the image fails to load.",
    { note: "Attributes sit inside the opening tag, written as `name=\"value\"`." },
  ],
  code: `<p>
  <a href="https://developer.mozilla.org" target="_blank">Read the MDN docs</a>
</p>

<img
  src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='90'><rect width='160' height='90' fill='orange'/></svg>"
  alt="An orange rectangle"
>`,
  quiz: [
    ask("Which attribute holds a link's address?", ["`src`", "`href`", "`alt`"], 1, "`href` is for links; `src` is for images and scripts."),
    ask("Why add `alt` text to an image?", ["It makes the image bigger", "It describes the image to people who can't see it", "It is the file name"], 1, "Screen readers read the `alt` text aloud."),
  ],
};

export default lesson;

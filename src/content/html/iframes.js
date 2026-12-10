import { ask } from "@/content/ask";

const lesson = {
  id: "iframes",
  title: "Iframes",
  minutes: 4,
  body: [
    "An `<iframe>` shows another page inside your page, such as a map or a video player.",
    "Give every iframe a `title`, so screen reader users know what it holds. `srcdoc` lets you write the inner page directly.",
    { note: "The `sandbox` attribute limits what the inner page may do." },
  ],
  code: `<h3>A page inside a page</h3>
<iframe title="Small example" width="260" height="100"
  srcdoc="<h4>Hello from inside</h4>"></iframe>`,
  quiz: [
    ask("What does an `iframe` show?", ["Another page", "Only an image"], 0, "It embeds a whole document."),
    ask("Why add a `title` to it?", ["To make it faster", "For screen readers"], 1, "The `title` says what the frame contains."),
  ],
};

export default lesson;

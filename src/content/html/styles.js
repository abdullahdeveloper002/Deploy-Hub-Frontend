import { ask } from "@/content/ask";

const lesson = {
  id: "styles",
  title: "Styling a page",
  minutes: 4,
  body: [
    "HTML describes what things are. CSS decides how they look. There are three ways to add it.",
    { list: [
        "The `style` attribute, for one element",
        "A `<style>` block in the head, for one page",
        "A separate file with `<link rel=\"stylesheet\" href=\"style.css\">`, for a whole site",
    ] },
    { note: "A separate file is best for real projects." },
  ],
  code: `<style>
  p { font-family: sans-serif; }
</style>

<h2 style="color:#2f6b4f">Styled with an attribute</h2>
<p>Styled with a style block.</p>`,
  quiz: [
    ask("Which way styles a whole website?", ["The `style` attribute", "A linked CSS file"], 1, "Every page can link the same file."),
    ask("What is CSS for?", ["How the page looks", "The page's database"], 0, "CSS handles appearance."),
  ],
};

export default lesson;

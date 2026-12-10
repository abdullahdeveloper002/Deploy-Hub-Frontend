import { ask } from "@/content/ask";

const lesson = {
  id: "fonts",
  title: "Fonts",
  minutes: 4,
  body: [
    "`font-family` takes a list. The browser uses the first one it has, so end with a general family.",
    { list: [
        "`font-size` how big",
        "`font-weight` how thick, 100 to 900",
        "`line-height` space between lines",
        "`letter-spacing` space between letters",
    ] },
  ],
  code: `<style>
  body { font-family: Georgia, "Times New Roman", serif; line-height: 1.7; }
  h2 { font-family: system-ui, sans-serif; font-weight: 800; letter-spacing: -0.02em; }
</style>

<h2>A bold sans-serif heading</h2>
<p>This paragraph uses a serif font with comfortable line spacing, which makes longer text easier to read.</p>`,
  quiz: [
    ask("Why list several fonts?", ["A backup if one is missing", "To use them all at once"], 0, "The browser picks the first available."),
    ask("Which property sets thickness?", ["`font-size`", "`font-weight`"], 1, "400 is normal, 700 is bold."),
  ],
};

export default lesson;

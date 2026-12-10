import { ask } from "@/content/ask";

const lesson = {
  id: "input-types",
  title: "Input types",
  minutes: 5,
  body: [
    "The `type` of an `<input>` changes the keyboard, the checks and the look.",
    { table: [
        ["Type", "For"],
        ["`text`", "A line of text"],
        ["`email`", "An email address"],
        ["`password`", "Hidden characters"],
        ["`number`", "Numbers only"],
        ["`date`", "A calendar"],
        ["`checkbox`", "Yes or no"],
        ["`radio`", "One choice from a group"],
    ] },
  ],
  code: `<p><label>Email <input type="email"></label></p>
<p><label>Age <input type="number" min="1" max="120"></label></p>
<p><label>Birthday <input type="date"></label></p>
<p><label><input type="checkbox"> Send me news</label></p>
<p>
  <label><input type="radio" name="size"> Small</label>
  <label><input type="radio" name="size"> Large</label>
</p>`,
  quiz: [
    ask("Which type allows only one choice in a group?", ["`radio`", "`checkbox`"], 0, "Radios with the same `name` exclude each other."),
    ask("Which type hides what you type?", ["`hidden`", "`password`"], 1, "`type=\"hidden\"` is not shown at all."),
  ],
};

export default lesson;

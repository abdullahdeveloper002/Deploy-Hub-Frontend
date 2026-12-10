import { ask } from "@/content/ask";

const lesson = {
  id: "forms",
  title: "Forms",
  minutes: 6,
  body: [
    "Forms collect information. An `<input>` is a field, and its `type` changes how it behaves: `text`, `email`, `password`, `number` and more.",
    "Give every field a `<label>`. Matching the label's `for` with the input's `id` lets people click the label to focus the field.",
  ],
  code: `<form onsubmit="event.preventDefault(); alert('Thanks!')">
  <p>
    <label for="name">Name</label><br>
    <input id="name" required>
  </p>
  <p>
    <label for="email">Email</label><br>
    <input id="email" type="email" required>
  </p>
  <button>Send</button>
</form>
<p>Press Send with the fields empty and see what happens.</p>`,
  quiz: [
    ask("What connects a label to its input?", ["The same class", "`for` on the label, `id` on the input", "The order they appear in"], 1, "`for` and `id` must hold the same value."),
    ask("Which type checks for an email address?", ["`type=\"email\"`", "`type=\"text\"`", "`type=\"mail\"`"], 0, "The browser checks the shape of the address for you."),
  ],
};

export default lesson;

import { ask } from "@/content/ask";

const lesson = {
  id: "form-validation",
  title: "Form validation",
  minutes: 4,
  body: [
    "The browser can check a form before it is sent, without any JavaScript.",
    { list: [
        "`required` the field cannot be empty",
        "`minlength` and `maxlength` limit the length",
        "`min` and `max` limit numbers",
        "`pattern` sets a text shape",
    ] },
    { note: "Always check again on the server. Browser checks can be skipped." },
  ],
  code: `<form onsubmit="alert('Looks good!'); return false">
  <p><label>Name <input required minlength="2"></label></p>
  <p><label>Pin <input pattern="[0-9]{4}" title="4 digits"></label></p>
  <button>Send</button>
</form>`,
  quiz: [
    ask("Which attribute stops an empty field?", ["`required`", "`pattern`"], 0, "`required` must be filled in."),
    ask("Is checking in the browser enough?", ["Yes", "No, check on the server too"], 1, "Someone can send data without your page."),
  ],
};

export default lesson;

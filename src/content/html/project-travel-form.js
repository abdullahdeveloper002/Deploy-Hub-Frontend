import { ask } from "@/content/ask";

const lesson = {
  id: "project-travel-form",
  title: "Project: holiday booking form",
  minutes: 15,
  body: [
    { definition: "In this project you build the booking form of a travel website, where a visitor asks for a holiday." },
    "Choose the best field for each question. A good field saves typing and stops many mistakes.",
    { flow: ["Pick a place", "Pick a date", "Add your details", "Send"], caption: "The order of questions in the form." },

    { heading: "Syntax" },
    "Every field follows the same pattern: a label, then a field with a matching `id` and a `name`.",
    {
      syntax: `<label for="place">Place</label>
<select id="place" name="place">...</select>`,
    },

    { heading: "Which field for which question" },
    {
      table: [
        ["Question", "Field"],
        ["Where do you want to go?", "`<select>`"],
        ["When?", "`<input type=\"date\">`"],
        ["How many people?", "`<input type=\"number\">`"],
        ["One kind of trip", "Radio buttons"],
        ["Any extras", "Checkboxes"],
        ["Anything else?", "`<textarea>`"],
        ["Send the form", "`<button>`"],
      ],
    },

    { heading: "Steps" },
    {
      list: [
        "Start with a heading and an empty `<form>`.",
        "Add the name and email fields and mark them `required`.",
        "Add the place, date and number of people.",
        "Group the radios and checkboxes in `<fieldset>` with a `<legend>`.",
        "Add the send button and try to send an empty form.",
      ],
    },

    { heading: "Examples" },
    "Radios with the same `name` form one group, so only one can be chosen.",
    {
      code: `<fieldset>
  <legend>Type of trip</legend>
  <label><input type="radio" name="trip" value="beach" checked> Beach</label>
  <label><input type="radio" name="trip" value="city"> City</label>
</fieldset>`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Radios with different names. Then the visitor can choose all of them.",
        "Fields without `name`. Their values are not sent.",
        "Trusting the browser checks alone. A real website must also check the data on the server.",
      ],
    },

    { heading: "Practice" },
    {
      list: [
        "Add a phone number field with `type=\"tel\"`.",
        "Add a return date.",
        "Add one more destination and one more extra.",
      ],
    },
    { note: "This form does not send anything. Its `onsubmit` code only shows a message. A real form needs an `action` address that receives the data." },
  ],
  code: `<h1>Book your holiday</h1>
<form onsubmit="event.preventDefault(); document.getElementById('msg').textContent = 'Request sent!'">
  <p><label>Name <input name="name" required></label></p>
  <p><label>Email <input type="email" name="email" required></label></p>
  <p>
    <label>Place
      <select name="place">
        <option>Hunza</option>
        <option>Istanbul</option>
        <option>Tokyo</option>
      </select>
    </label>
  </p>
  <p><label>Date <input type="date" name="date" required></label></p>
  <p><label>People <input type="number" name="people" min="1" max="10" value="2"></label></p>
  <fieldset>
    <legend>Extras</legend>
    <label><input type="checkbox" name="hotel"> Hotel</label>
    <label><input type="checkbox" name="guide"> Guide</label>
  </fieldset>
  <p><label>Notes <textarea name="notes" rows="3" cols="30"></textarea></label></p>
  <button>Book</button>
</form>
<p id="msg"></p>`,
  quiz: [
    ask("Which field suits a list of destinations?", ["`<select>`", "`<br>`", "`<caption>`"], 0, "`<select>` gives a drop-down list."),
    ask("Which fields allow several extras at once?", ["Radio buttons", "Checkboxes"], 1, "Each checkbox is its own yes or no."),
    ask("What does `required` do?", ["Hides the field", "Stops sending while the field is empty", "Fills the field for you"], 1, "The browser asks the visitor to fill it in."),
    ask("What does the `name` of a field do?", ["Labels the value that is sent", "Changes the font", "Adds a border"], 0, "The server receives the value under that name."),
  ],
};

export default lesson;

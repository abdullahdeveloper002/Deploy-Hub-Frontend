import { ask } from "@/content/ask";

const lesson = {
  id: "input-types",
  title: "Input types",
  minutes: 7,
  body: [
    { definition: "An input type is the value of the `type` attribute of `<input>`. It decides what kind of data the field takes." },
    "The `type` of an `<input>` changes the keyboard, the checks and the look. On a phone, `email` and `number` can show a more suitable keyboard.",
    "If you leave `type` out, or write a type the browser does not know, you get a text field.",

    {
      compare: [
        {
          title: "Text-like",
          lines: [
            "`text`",
            "`email`",
            "`password`",
            "`search`",
            "`tel`",
            "`url`"
          ]
        },
        {
          title: "Numbers and dates",
          lines: [
            "`number`",
            "`range`",
            "`date`",
            "`time`",
            "`color`"
          ]
        },
        {
          title: "Choices and actions",
          lines: [
            "`checkbox`",
            "`radio`",
            "`file`",
            "`button`",
            "`submit`"
          ]
        }
      ],
      caption: "The same `<input>` tag, three kinds of job. The `type` attribute picks the control."
    },

    { heading: "Syntax" },
    { syntax: "<input type=\"kind\" name=\"field-name\" value=\"starting-value\">" },
    {
      table: [
        ["Part", "What it means"],
        ["`type`", "The kind of field"],
        ["`name`", "The name the value is sent under"],
        ["`value`", "The starting value. For checkboxes and radios, the value that is sent"],
      ],
    },

    { heading: "When to choose a type" },
    {
      list: [
        "Choose the type that matches the data, so the browser can help the visitor.",
        "Use `radio` for one choice from a few, and `checkbox` for any number of choices.",
        "Use `text` for numbers that are not amounts, such as a card number or a PIN.",
      ],
    },

    { heading: "Examples" },
    "A number field with limits. `step=\"1\"` allows whole numbers, and small arrows may appear.",
    {
      code: `<label>Tickets
  <input type="number" name="tickets" min="1" max="6" step="1" value="2">
</label>`,
    },
    "Radios with the same `name` form one group, so choosing one clears the other. `checked` selects one at the start.",
    {
      code: `<label><input type="radio" name="plan" value="free" checked> Free</label>
<label><input type="radio" name="plan" value="paid"> Paid</label>`,
    },
    "A slider and a colour picker. The browser draws the controls for you.",
    {
      code: `<label>Volume <input type="range" min="0" max="10"></label>
<label>Colour <input type="color" value="#2f6b4f"></label>`,
    },

    "`file` lets the visitor pick a file. `button` makes a button that does nothing until JavaScript gives it a job, while `submit` sends the form.",
    {
      code: `<input type="file">
<input type="button" value="Click me">
<input type="submit" value="Send">`,
    },

    { heading: "Input types" },
    {
      table: [
        ["Type", "For"],
        ["`text`", "A line of text"],
        ["`email`", "An email address"],
        ["`password`", "Hidden characters"],
        ["`number`", "An amount that can go up and down"],
        ["`tel`", "A phone number"],
        ["`url`", "A web address"],
        ["`search`", "A search box"],
        ["`date`", "A calendar"],
        ["`time`", "A time of day"],
        ["`checkbox`", "Yes or no"],
        ["`radio`", "One choice from a group"],
        ["`range`", "A slider"],
        ["`color`", "A colour picker"],
        ["`file`", "Choosing a file to upload"],
        ["`hidden`", "A value sent with the form but not shown"],
        ["`button`", "A plain button for JavaScript"],
        ["`submit`", "A button that sends the form"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Giving radios in one group different names. Then several can be selected.",
        "Leaving out `value` on a radio or checkbox. The server only receives `on`.",
        "Using `number` for a phone number. Leading zeros, spaces and `+` cause trouble. Use `tel`.",
        "Trusting `hidden` or `password` for safety. Hidden values can be changed, and `password` only hides the characters on screen.",
        "Uploading files without `method=\"post\"` and `enctype=\"multipart/form-data\"` on the form.",
      ],
    },
    { note: "A `date` field looks different in each browser, but the value it sends is always written as year-month-day." },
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
    ask("Which type fits a phone number best?", ["`number`", "`text`", "`tel`"], 2, "`tel` can show a phone keypad and keeps zeros and `+`."),
    ask("What do you get if you leave `type` out?", ["A button", "A text field", "A checkbox"], 1, "`text` is the default type."),
  ],
};

export default lesson;

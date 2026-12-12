import { ask } from "@/content/ask";

const lesson = {
  id: "fragments-portals",
  title: "Fragments and portals",
  minutes: 8,
  body: [
    { definition: "A fragment groups elements without adding an element to the page. A portal shows part of a component in a different place on the page." },
    "Fragments keep your HTML clean. Portals help with things that must sit above everything else, such as pop-up windows, which a parent box could otherwise cut off.",

    {
      compare: [
        {
          title: "Fragment",
          lines: ["Groups elements together.", "Adds no extra element to the page."]
        },
        {
          title: "Portal",
          lines: ["Draws a child in another place on the page.", "Often into `document.body`.", "Events still bubble up the React tree."]
        }
      ],
      caption: "A fragment removes a wrapper. A portal moves where something is drawn."
    },

    { heading: "Syntax" },
    { syntax: "<>\n  <A />\n  <B />\n</>\n\n<Fragment key={id}>...</Fragment>\n\ncreatePortal(<Modal />, document.body)" },
    {
      table: [
        ["Part", "What it means"],
        ["`<>` and `</>`", "The short form of a fragment"],
        ["`<Fragment key={id}>`", "The long form, needed when a list item needs a key"],
        ["`createPortal`", "A function imported from `react-dom`"],
        ["First argument", "What to show"],
        ["Second argument", "The real element where it should appear"],
      ],
    },

    { heading: "When to use them" },
    {
      list: [
        "A fragment when a component must return several elements side by side.",
        "A fragment inside tables and lists, where an extra `div` would break the HTML.",
        "A portal for pop-up windows, tooltips and small messages that float on top.",
      ],
    },

    { heading: "Examples" },
    "A fragment keeps table cells valid. This shows one table row with two cells.",
    {
      code: `function Cells() {
  return (
    <>
      <td>Tea</td>
      <td>2.50</td>
    </>
  );
}

function App() {
  return (
    <table>
      <tbody>
        <tr>
          <Cells />
        </tr>
      </tbody>
    </table>
  );
}`,
    },
    "The long form takes a key. This shows a list of terms, each followed by its meaning.",
    {
      code: `import { Fragment } from "react";

const terms = [
  { id: 1, word: "Prop", meaning: "A value from the parent" },
  { id: 2, word: "State", meaning: "A value the component remembers" },
];

function Glossary() {
  return (
    <dl>
      {terms.map((term) => (
        <Fragment key={term.id}>
          <dt>{term.word}</dt>
          <dd>{term.meaning}</dd>
        </Fragment>
      ))}
    </dl>
  );
}`,
    },
    "A portal moves content to `document.body`. This shows a message at the bottom corner of the screen, although the component sits inside a small box.",
    {
      code: `import { createPortal } from "react-dom";

function Toast() {
  return createPortal(
    <p style={{ position: "fixed", bottom: 8, right: 8 }}>Saved</p>,
    document.body,
  );
}

function App() {
  return (
    <div style={{ width: 100, overflow: "hidden" }}>
      <Toast />
    </div>
  );
}`,
    },

    { heading: "How a portal behaves" },
    {
      table: [
        ["Question", "Answer"],
        ["Where is it in the real page?", "In the element you chose"],
        ["Where is it in the React tree?", "Still inside the component that created it"],
        ["Can it read context and use state?", "Yes, as usual"],
        ["Where do its events go?", "Up through its React parents"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `<> </>` for a list item that needs a key. Use `Fragment` with `key`.",
        "Importing `createPortal` from `react`. It comes from `react-dom`.",
        "Building a pop-up that the keyboard cannot use. Move focus into it and let the Escape key close it.",
        "Passing an element to `createPortal` that is not on the page yet.",
      ],
    },
    { note: "The HTML `<dialog>` element handles focus and the Escape key for you when you open it with `showModal()`. It is a good choice for pop-ups." },
  ],
  code: `import { useState } from "react";
import { createPortal } from "react-dom";
import { createRoot } from "react-dom/client";

function Popup({ onClose }) {
  return createPortal(
    <div style={{ position: "fixed", inset: 0, background: "rgba(0, 0, 0, 0.4)", display: "grid", placeItems: "center" }}>
      <div role="dialog" aria-label="Message" onKeyDown={(e) => e.key === "Escape" && onClose()} style={{ background: "white", padding: 20, borderRadius: 12 }}>
        <p>I am outside the small box.</p>
        <button onClick={onClose} autoFocus>
          Close
        </button>
      </div>
    </div>,
    document.body,
  );
}

function App() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <h3>Fragments and portals</h3>
      {/* Clicks in the popup also reach this box, its parent in React. */}
      <div
        onClick={() => console.log("The box heard a click")}
        style={{ width: 160, height: 60, overflow: "hidden", border: "1px solid #cfdcd4", padding: 8 }}
      >
        <button onClick={() => setOpen(true)}>Open popup</button>
        {open && <Popup onClose={() => setOpen(false)} />}
      </div>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("What does a fragment add to the page?", ["A `div`", "Nothing of its own", "A `span`"], 1, "Only its children appear."),
    ask("Which fragment form accepts a key?", ["`<Fragment key={id}>`", "`<key={id}>`", "`<></key>`"], 0, "The short form cannot take props."),
    ask("Where is `createPortal` imported from?", ["`react`", "`react-router`", "`react-dom`"], 2, "It deals with the real page, so it is part of `react-dom`."),
    ask("A button in a portal is clicked. Which parents hear the event?", ["Only elements of `document.body`", "Its parents in the React tree", "No parents"], 1, "React events follow the component tree."),
  ],
};

export default lesson;

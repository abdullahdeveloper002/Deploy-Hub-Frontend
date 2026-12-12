import { ask } from "@/content/ask";

const lesson = {
  id: "styling",
  title: "Styling",
  minutes: 8,
  body: [
    { definition: "Styling in React uses normal CSS. You connect it to elements with `className`, or you set a few values directly with the `style` prop." },
    "Most projects keep their styles in CSS files and give elements class names. Inline styles are useful for values that come from your data, such as the width of a progress bar.",

    {
      compare: [
        {
          title: "className and a CSS file",
          tone: "good",
          lines: ["Styles live in a CSS file.", "Many elements share one class.", "Use it for most of your styles."]
        },
        {
          title: "The style prop",
          lines: ["A JavaScript object on one element.", "The value can come from your data.", "Use it for one changing value, such as a width."]
        }
      ],
      caption: "Use classes by default. Use inline styles when the value comes from data."
    },

    { heading: "Syntax" },
    { syntax: "<div className=\"card\">...</div>\n\n<div style={{ propertyName: value }}>...</div>" },
    {
      table: [
        ["Part", "What it means"],
        ["`className`", "One or more CSS class names, separated by spaces"],
        ["`style`", "An object with CSS properties"],
        ["`propertyName`", "The CSS name in camelCase, such as `fontSize`"],
        ["`value`", "Text such as `\"2rem\"`, or a number"],
        ["`{{ }}`", "Outer braces for JavaScript, inner braces for the object"],
      ],
    },

    { heading: "When to use each way" },
    {
      list: [
        "Use CSS classes for most styling. They support hover, screen sizes and reuse.",
        "Use `style` for values worked out while the app runs.",
        "Use CSS Modules or a tool such as Tailwind CSS in bigger projects.",
      ],
    },

    { heading: "Examples" },
    "A class name can change with the data. This shows one button with the classes `tab` and `active`.",
    {
      code: `function Tab({ active }) {
  return <button className={active ? "tab active" : "tab"}>Home</button>;
}

function App() {
  return <Tab active={true} />;
}`,
    },
    "An inline style can use a prop. This shows a grey track with a green bar that fills 70 percent of it.",
    {
      code: `function Progress({ percent }) {
  return (
    <div style={{ background: "#e5ebe7", height: 10 }}>
      <div style={{ width: percent + "%", background: "#2f7d5b", height: 10 }} />
    </div>
  );
}

function App() {
  return <Progress percent={70} />;
}`,
    },
    "In a real project you can import a CSS Module, so class names do not clash between files. This shows a button styled by the `primary` class from that file. The preview on this site cannot import CSS files.",
    {
      code: `import styles from "./Button.module.css";

export default function Button() {
  return <button className={styles.primary}>Save</button>;
}`,
    },

    { heading: "Inline style values" },
    {
      table: [
        ["CSS", "In a style object"],
        ["`background-color: red`", "`backgroundColor: \"red\"`"],
        ["`font-size: 18px`", "`fontSize: 18`"],
        ["`margin-top: 2rem`", "`marginTop: \"2rem\"`"],
        ["`line-height: 1.5`", "`lineHeight: 1.5`"],
        ["`--accent: green`", "`\"--accent\": \"green\"`"],
      ],
    },
    "A plain number becomes pixels for sizes. Properties that have no unit, such as `lineHeight`, `opacity` and `fontWeight`, keep the number as it is.",

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `style=\"color: red\"`. React needs an object here.",
        "Writing `font-size` as a name in the object. Use `fontSize`.",
        "Writing `class` instead of `className`.",
        "Expecting `style` to handle hover or media queries. Those need real CSS.",
      ],
    },
    { note: "The playground below puts its CSS in a `<style>` element, because it has only one file." },
  ],
  code: `import { createRoot } from "react-dom/client";

const css = \`
  .card { border: 1px solid #cfdcd4; border-radius: 12px; padding: 14px; margin-bottom: 10px; }
  .card.urgent { background: #fff4e0; border-color: #e0a84a; }
  .card:hover { border-color: #2f7d5b; }
\`;

function Task({ title, urgent, percent }) {
  return (
    <div className={urgent ? "card urgent" : "card"}>
      <strong>{title}</strong>
      <div style={{ background: "#e5ebe7", borderRadius: 6, marginTop: 8 }}>
        <div style={{ width: percent + "%", height: 8, background: "#2f7d5b", borderRadius: 6 }} />
      </div>
    </div>
  );
}

function App() {
  return (
    <>
      <style>{css}</style>
      <Task title="Write the report" urgent percent={30} />
      <Task title="Clean the desk" percent={80} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("How do you write `background-color` in a style object?", ["`background-color`", "`Background_Color`", "`backgroundColor`"], 2, "Style names use camelCase."),
    ask("Which line is correct?", ["`style={{ color: \"green\" }}`", "`style=\"color: green\"`", "`style={color: green}`"], 0, "`style` takes an object, so there are two pairs of braces."),
    ask("What does `fontSize: 20` mean?", ["20 percent", "20 pixels", "20 rem"], 1, "React adds `px` to plain numbers for sizes."),
    ask("Which is the best tool for a hover effect?", ["A CSS class with `:hover`", "The `style` prop", "A new component"], 0, "Inline styles cannot describe hover."),
  ],
};

export default lesson;

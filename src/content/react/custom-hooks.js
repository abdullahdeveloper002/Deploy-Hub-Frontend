import { ask } from "@/content/ask";

const lesson = {
  id: "custom-hooks",
  title: "Custom hooks",
  minutes: 9,
  body: [
    { definition: "A custom hook is your own function whose name starts with `use` and that calls other hooks. It lets several components reuse the same logic." },
    "A component reuses screen pieces. A hook reuses behaviour, such as a toggle, a timer or a form field. The hook returns whatever the component needs.",

    {
      graph: {
        nodes: {
          Menu: [
            0,
            0
          ],
          Modal: [
            0,
            1
          ],
          useToggle: [
            1,
            0.5
          ]
        },
        edges: [
          ["Menu", "useToggle"],
          ["Modal", "useToggle"]
        ],
        directed: true,
        mark: ["useToggle"]
      },
      caption: "Both components call `useToggle`. The logic is shared, and each one gets its own state."
    },

    { heading: "Syntax" },
    { syntax: "function useSomething(input) {\n  const [value, setValue] = useState(input);\n  // more logic\n  return [value, setValue];\n}" },
    {
      table: [
        ["Part", "What it means"],
        ["`use`", "Required start of the name. It shows that the rules of hooks apply"],
        ["`input`", "Anything the hook needs from the component"],
        ["`useState`", "Custom hooks can call any other hook"],
        ["`return`", "What the component receives: a value, array or object"],
      ],
    },

    { heading: "When to write a custom hook" },
    {
      list: [
        "When two components contain the same state and effect code.",
        "When an effect is long and a good name would explain it.",
        "A function that calls no hooks is just a normal function. Do not name it `use...`.",
      ],
    },

    { heading: "Examples" },
    "A toggle is a good first hook. This shows a button that switches between `Off` and `On`.",
    {
      code: `import { useState } from "react";

function useToggle(start = false) {
  const [on, setOn] = useState(start);
  const toggle = () => setOn((current) => !current);
  return [on, toggle];
}

function Light() {
  const [on, toggle] = useToggle();
  return <button onClick={toggle}>{on ? "On" : "Off"}</button>;
}`,
    },
    "A hook can hide an effect. This shows the width of the window, and the number changes when you resize it.",
    {
      code: `import { useEffect, useState } from "react";

function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const update = () => setWidth(window.innerWidth);
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return width;
}

function App() {
  const width = useWindowWidth();
  return <p>The window is {width} pixels wide.</p>;
}`,
    },

    { heading: "Ideas for hooks" },
    {
      table: [
        ["Hook", "What it could return"],
        ["`useToggle()`", "An on or off value and a function to flip it"],
        ["`useField()`", "The text of an input and its change handler"],
        ["`useWindowWidth()`", "The current width"],
        ["`useUser(id)`", "A user, a loading flag and an error"],
      ],
    },

    { heading: "What is shared and what is not" },
    {
      list: [
        "The code is shared. The state is not.",
        "Each call to a hook gets its own state and its own effects.",
        "To share the same data between components, lift state up or use context.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Naming a hook without `use`. Tools can then no longer check the rules of hooks.",
        "Calling a hook inside an `if` or a loop.",
        "Expecting two components that use the same hook to share one value.",
        "Making one very large hook that does many unrelated jobs.",
      ],
    },
    { note: "Name a hook after what it gives you, such as `useOnlineStatus`. The component code then reads like a sentence." },
  ],
  code: `import { useState } from "react";
import { createRoot } from "react-dom/client";

function useField(start = "") {
  const [value, setValue] = useState(start);

  return {
    value,
    reset: () => setValue(start),
    input: { value, onChange: (event) => setValue(event.target.value) },
  };
}

function App() {
  const first = useField("Muhammad");
  const last = useField("Abdullah");

  return (
    <>
      <p>
        <input placeholder="First name" {...first.input} />
      </p>
      <p>
        <input placeholder="Last name" {...last.input} />
      </p>
      <p>
        Full name: {first.value} {last.value}
      </p>
      <button
        onClick={() => {
          first.reset();
          last.reset();
        }}
      >
        Reset
      </button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("How must the name of a custom hook start?", ["`hook`", "`use`", "A capital letter"], 1, "React tools use the `use` prefix to check the rules."),
    ask("Two components call `useToggle()`. What do they share?", ["The logic only", "The same on or off value", "Nothing at all"], 0, "Each call has its own state."),
    ask("What can a custom hook return?", ["Only JSX", "Only one number", "Any value, such as an array or object"], 2, "It is a normal function in that way."),
    ask("A function formats a date and calls no hooks. How should you name it?", ["`useDate`", "`formatDate`", "`UseDate`"], 1, "Without hook calls it is an ordinary function."),
  ],
};

export default lesson;

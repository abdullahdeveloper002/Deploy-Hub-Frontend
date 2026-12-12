import { ask } from "@/content/ask";

const lesson = {
  id: "memo",
  title: "useMemo and useCallback",
  minutes: 10,
  body: [
    { definition: "`useMemo` remembers the result of a calculation between renders. `useCallback` remembers a function. Both are tools for speed." },
    "Normally everything inside a component is made again on each render. That is usually fine. When it is too slow, these hooks reuse the old result as long as the dependencies stay the same.",

    {
      compare: [
        {
          title: "Without `memo`",
          lines: ["The parent renders.", "Every child renders too.", "Even when its props did not change."]
        },
        {
          title: "With `memo`",
          tone: "good",
          lines: ["The parent renders.", "React compares the child's props.", "Same props: the child is skipped."]
        }
      ],
      caption: "`memo` skips a child when its props are the same as last time."
    },

    { heading: "Syntax" },
    { syntax: "const result = useMemo(() => calculate(a), [a]);\n\nconst handler = useCallback(() => {\n  save(id);\n}, [id]);\n\nconst Child = memo(function Child(props) {\n  return <p>{props.text}</p>;\n});" },
    {
      table: [
        ["Part", "What it means"],
        ["`useMemo(fn, deps)`", "Runs `fn` and keeps what it returns"],
        ["`useCallback(fn, deps)`", "Keeps the function `fn` itself"],
        ["`deps`", "When one of these changes, the old result is thrown away"],
        ["`memo(Component)`", "Skips rendering the component when its props have not changed"],
      ],
    },

    { heading: "When to use them" },
    {
      list: [
        "`useMemo` for a calculation that you can notice is slow, such as sorting thousands of items.",
        "`useCallback` for a function passed to a child that is wrapped in `memo`.",
        "Both when a value is a dependency of an effect and must not change on every render.",
        "Do not add them everywhere. Measure first.",
      ],
    },

    { heading: "Examples" },
    "The list is sorted only when `names` changes. This shows three fruit names in ABC order, and clicking the button does not sort them again.",
    {
      code: `import { useMemo, useState } from "react";

function Names({ names }) {
  const [count, setCount] = useState(0);
  const sorted = useMemo(() => names.toSorted(), [names]);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>{count}</button>
      <p>{sorted.join(", ")}</p>
    </>
  );
}

const list = ["Mango", "Apple", "Banana"];

function App() {
  return <Names names={list} />;
}`,
    },
    "`memo` and `useCallback` work as a pair. This shows a counter and a `Help` button. Counting does not render the help button again.",
    {
      code: `import { memo, useCallback, useState } from "react";

const HelpButton = memo(function HelpButton({ onHelp }) {
  console.log("HelpButton rendered");
  return <button onClick={onHelp}>Help</button>;
});

function App() {
  const [count, setCount] = useState(0);
  const showHelp = useCallback(() => console.log("Here is some help"), []);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>{count}</button>
      <HelpButton onHelp={showHelp} />
    </>
  );
}`,
    },

    { heading: "Which tool does what" },
    {
      table: [
        ["Tool", "Remembers", "Typical use"],
        ["`useMemo`", "A value", "A slow filter or sort"],
        ["`useCallback`", "A function", "A handler for a memoised child"],
        ["`memo`", "A component's last result", "A slow child with props that rarely change"],
      ],
    },
    "The React Compiler is a build tool that can add this kind of caching for you. In a project that uses it, you rarely write these by hand.",

    { heading: "Common mistakes" },
    {
      list: [
        "Using them to fix a bug. Your code must work correctly without them.",
        "Leaving a value out of the dependency list. You then get an old result.",
        "Using `useCallback` when the child is not wrapped in `memo`. It saves no renders.",
        "Passing a new object or array to a `memo` child. It counts as a change every time.",
      ],
    },
    { note: "First try simpler fixes, such as moving state into the component that really uses it. Then fewer parts render at all." },
  ],
  code: `import { memo, useCallback, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";

const SaveButton = memo(function SaveButton({ onSave }) {
  console.log("SaveButton rendered");
  return <button onClick={onSave}>Save</button>;
});

function sumUpTo(limit) {
  let total = 0;
  for (let i = 1; i <= limit; i++) total += i;
  return total;
}

function App() {
  const [limit, setLimit] = useState(100);
  const [likes, setLikes] = useState(0);

  const total = useMemo(() => {
    console.log("Adding the numbers up to " + limit);
    return sumUpTo(limit);
  }, [limit]);

  // The same function on every render, so SaveButton can be skipped.
  const save = useCallback(() => console.log("Saved"), []);

  return (
    <>
      <p>
        Sum from 1 to {limit} is {total}
      </p>
      <button onClick={() => setLimit(limit + 100)}>Bigger number</button>{" "}
      <button onClick={() => setLikes(likes + 1)}>Like ({likes})</button>{" "}
      <SaveButton onSave={save} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("What does `useMemo` remember?", ["A function's name", "The result of a calculation", "A DOM element"], 1, "It stores what your function returns."),
    ask("What does `useCallback` remember?", ["A function", "A number only", "A whole component"], 0, "You get the same function back until a dependency changes."),
    ask("What does `memo` do?", ["Saves state in the browser", "Makes a component load later", "Skips a render when the props have not changed"], 2, "It compares the new props with the old ones."),
    ask("When should you add these tools?", ["To every value", "When something is measurably slow", "Only in class components"], 1, "They add code, so use them where they help."),
  ],
};

export default lesson;

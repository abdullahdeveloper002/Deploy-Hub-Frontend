import { ask } from "@/content/ask";

const lesson = {
  id: "objects-arrays-state",
  title: "Objects and arrays in state",
  minutes: 10,
  body: [
    { definition: "To update an object or array in state, you make a new copy with your change and pass the copy to the setter. You do not edit the old one." },
    "React checks whether you gave it a different object. If you change the old object and pass it back, React sees the same object and may not render again. Treat state as read only.",

    {
      compare: [
        {
          title: "Change the old object",
          tone: "bad",
          lines: ["`user.name = \"Sam\"`", "`setUser(user)`", "It is the same object, so React may not render."]
        },
        {
          title: "Make a copy",
          tone: "good",
          lines: ["`setUser({ ...user, name: \"Sam\" })`", "A new object goes to the setter.", "React sees a change and renders."]
        }
      ],
      caption: "Treat state as read only. Pass a new copy to the setter."
    },

    { heading: "Syntax" },
    { syntax: "setUser({ ...user, name: \"New name\" });\n\nsetItems([...items, newItem]);\nsetItems(items.filter((item) => item.id !== id));\nsetItems(items.map((item) => (item.id === id ? { ...item, done: true } : item)));" },
    {
      table: [
        ["Part", "What it means"],
        ["`{ ...user }`", "Copies the properties of `user` into a new object"],
        ["`name: \"New name\"`", "Replaces one property in the copy"],
        ["`[...items, newItem]`", "A new array with one more item at the end"],
        ["`filter`", "A new array without some items"],
        ["`map`", "A new array where some items are replaced"],
      ],
    },

    { heading: "When to use this" },
    {
      list: [
        "To keep related values together, such as the fields of a profile.",
        "To add, remove or edit items in a to-do list or a shopping cart.",
        "If two values do not belong together, two `useState` calls are simpler.",
      ],
    },

    { heading: "Examples" },
    "Copy the object, then replace one property. This shows `Muhammad Abdullah, Paris`, and a click changes it to `Muhammad Abdullah, Rome`.",
    {
      code: `import { useState } from "react";

function Traveller() {
  const [person, setPerson] = useState({ name: "Muhammad Abdullah", city: "Paris" });

  return (
    <button onClick={() => setPerson({ ...person, city: "Rome" })}>
      {person.name}, {person.city}
    </button>
  );
}`,
    },
    "Build a new array to add or remove. This shows a list of colours with a button that adds `Green`. Clicking a colour button removes it.",
    {
      code: `import { useState } from "react";

function Colors() {
  const [colors, setColors] = useState(["Red", "Blue"]);

  return (
    <>
      <button onClick={() => setColors([...colors, "Green"])} disabled={colors.includes("Green")}>
        Add green
      </button>
      <ul>
        {colors.map((color) => (
          <li key={color}>
            <button onClick={() => setColors(colors.filter((c) => c !== color))}>{color}</button>
          </li>
        ))}
      </ul>
    </>
  );
}`,
    },
    "A nested object needs a copy at every level that changes. This shows a theme name, and a click changes it from `light` to `dark`.",
    {
      code: `import { useState } from "react";

function Settings() {
  const [settings, setSettings] = useState({ user: "Abdullah", look: { theme: "light", size: 16 } });

  function chooseDark() {
    setSettings({ ...settings, look: { ...settings.look, theme: "dark" } });
  }

  return <button onClick={chooseDark}>Theme: {settings.look.theme}</button>;
}`,
    },

    { heading: "Safe ways to change arrays" },
    {
      table: [
        ["Task", "Avoid (changes the array)", "Use (makes a new array)"],
        ["Add", "`push`, `unshift`", "`[...list, item]` or `[item, ...list]`"],
        ["Remove", "`pop`, `shift`, `splice`", "`filter`"],
        ["Replace", "`list[0] = item`", "`map` or `with`"],
        ["Sort", "`sort`", "`toSorted`"],
        ["Reverse", "`reverse`", "`toReversed`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `user.age = 30` and then `setUser(user)`. The screen may not change.",
        "Forgetting `...user`. The new object then has only the one property you wrote.",
        "Thinking spread copies everything deeply. It copies one level only.",
        "Writing `setItems(items.push(item))`. `push` returns a number, not the array.",
      ],
    },
    { note: "Use the function form, `setItems((current) => [...current, item])`, when one update must build on another." },
  ],
  code: `import { useState } from "react";
import { createRoot } from "react-dom/client";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Read a chapter", done: false },
    { id: 2, title: "Write some code", done: true },
  ]);
  const [nextId, setNextId] = useState(3);

  function addTask() {
    setTasks([...tasks, { id: nextId, title: "Task " + nextId, done: false }]);
    setNextId(nextId + 1);
  }

  function toggle(id) {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));
  }

  function remove(id) {
    console.log("Removing task " + id);
    setTasks(tasks.filter((task) => task.id !== id));
  }

  return (
    <>
      <button onClick={addTask}>Add task</button>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <input type="checkbox" checked={task.done} onChange={() => toggle(task.id)} aria-label={task.title} />
            <span style={{ textDecoration: task.done ? "line-through" : "none" }}> {task.title} </span>
            <button onClick={() => remove(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("How do you change only the `age` of a `user` object in state?", ["`user.age = 20`", "`setUser({ ...user, age: 20 })`", "`setUser({ age: 20 })`"], 1, "Copy the old properties, then replace `age`."),
    ask("Which method removes items without changing the old array?", ["`filter`", "`splice`", "`pop`"], 0, "`filter` returns a new array."),
    ask("Why should you not edit state directly?", ["JavaScript does not allow it", "It makes the page reload", "React may not notice the change and not render again"], 2, "React compares the old and new values. The same object looks unchanged."),
    ask("What does `[...list, x]` make?", ["The same array with `x` added", "An array with only `x`", "A new array with all of `list` and then `x`"], 2, "Spread copies the items into a new array."),
  ],
};

export default lesson;

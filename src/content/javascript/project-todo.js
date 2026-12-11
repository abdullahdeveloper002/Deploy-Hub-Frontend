import { ask } from "@/content/ask";

const lesson = {
  id: "project-todo",
  title: "Project: To-do list",
  minutes: 18,
  kind: "web",
  body: [
    { definition: "A to-do list lets you create tasks, see them all and delete them. The tasks are saved in local storage, so they are still there after a reload." },
    "This project brings together arrays, JSON, local storage, events and building elements.",
    { flow: ["Load saved tasks", "Show them", "Add or delete", "Save and show again"], caption: "The list in the page always matches the array" },

    { heading: "Syntax" },
    { syntax: "localStorage.setItem(\"todos\", JSON.stringify(todos));\n\nconst todos = JSON.parse(localStorage.getItem(\"todos\") ?? \"[]\");" },
    {
      table: [
        ["Part", "What it means"],
        ["`setItem(key, text)`", "Saves a string under a name"],
        ["`getItem(key)`", "Reads it back, or gives `null`"],
        ["`JSON.stringify`", "Turns an array into a string"],
        ["`JSON.parse`", "Turns the string back into an array"],
        ["`?? \"[]\"`", "Uses an empty list the first time"],
      ],
    },

    { heading: "Plan" },
    {
      list: [
        "Keep the tasks in one array.",
        "Write `render` to draw the array as a list.",
        "Write `save` to store the array.",
        "On add or delete: change the array, save, render.",
      ],
    },

    { heading: "The logic first" },
    "Adding and removing are plain array work. Each function returns a new list.",
    {
      code: `const add = (todos, text) => [...todos, text];
const remove = (todos, index) => todos.filter((_, i) => i !== index);

let todos = [];
todos = add(todos, "Read");
todos = add(todos, "Practise");
todos = remove(todos, 0);

console.log(todos);
console.log(JSON.stringify(todos));`,
      output: `["Practise"]\n["Practise"]`,
    },

    { heading: "Make it better" },
    {
      list: [
        "Tick a task as done instead of deleting it.",
        "Edit the text of a task.",
        "Show how many tasks are left.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Saving the array without `JSON.stringify`. It is stored as plain text and cannot be read back properly.",
        "Changing the array and forgetting to save or to render.",
        "Putting the typed text into `innerHTML`. Use `textContent`.",
        "Adding empty tasks. Trim the text and check it first.",
      ],
    },
    { note: "The preview here runs in a locked box where local storage is blocked, so the code uses a stand-in and the tasks are forgotten on reload. Save it as an `.html` file and open it in your browser, and the tasks are kept." },
  ],
  code: `<h3>To-do list</h3>
<form id="form">
  <input id="task" placeholder="New task" required>
  <button>Add</button>
</form>
<ul id="list"></ul>

<script>
  // Some places block local storage, so keep a stand-in for them
  let memory = "[]";

  function load() {
    try {
      return JSON.parse(localStorage.getItem("todos") ?? "[]");
    } catch {
      return JSON.parse(memory);
    }
  }

  function save() {
    memory = JSON.stringify(todos);
    try {
      localStorage.setItem("todos", memory);
    } catch {}
  }

  let todos = load();
  const list = document.querySelector("#list");
  const input = document.querySelector("#task");

  function render() {
    list.replaceChildren();
    todos.forEach((text, index) => {
      const item = document.createElement("li");
      item.textContent = text + " ";

      const button = document.createElement("button");
      button.textContent = "Delete";
      button.addEventListener("click", () => {
        todos.splice(index, 1);
        save();
        render();
      });

      item.append(button);
      list.append(item);
    });
  }

  document.querySelector("#form").addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    todos.push(text);
    input.value = "";
    save();
    render();
  });

  render();
</script>`,
  quiz: [
    ask("What can local storage hold directly?", ["Arrays", "Strings", "Functions"], 1, "Turn other values into a string with `JSON.stringify`."),
    ask("What does `getItem` give for a name that was never saved?", ["`null`", "`\"\"`", "`[]`"], 0, "That is why `?? \"[]\"` is used."),
    ask("What must happen after deleting a task from the array?", ["Reload the browser", "Nothing", "Save the array and draw the list again"], 2, "The page does not update itself."),
    ask("Why show a task with `textContent`?", ["It is shorter to type", "Typed HTML is shown as text and cannot run", "It saves the task"], 1, "User input should never be read as HTML."),
  ],
};

export default lesson;

import { ask } from "@/content/ask";

const lesson = {
  id: "drag-and-drop",
  title: "Drag and drop",
  minutes: 8,
  body: [
    { definition: "Drag and drop lets a visitor pick up something on the page, move it with the pointer and let it go somewhere else." },
    "The `draggable=\"true\"` attribute makes an element something you can drag. Links and images can be dragged already. JavaScript decides what happens when it is dropped.",
    "The item you move and the place that receives it each get their own events. A normal element does not accept drops until you allow it.",

    {
      sequence: {
        actors: [
          "Item",
          "Drop zone"
        ],
        steps: [
          [
            "Item",
            "Item",
            "dragstart"
          ],
          [
            "Item",
            "Drop zone",
            "dragover: preventDefault()"
          ],
          [
            "Drop zone",
            "Drop zone",
            "drop: read the data"
          ],
          [
            "Item",
            "Item",
            "dragend"
          ]
        ]
      },
      caption: "The zone accepts a drop only if you call `preventDefault()` during `dragover`."
    },

    { heading: "Syntax" },
    {
      syntax: `<p id="item" draggable="true">Move me</p>
<div id="zone">Drop here</div>

<script>
  item.addEventListener("dragstart", (event) => {
    event.dataTransfer.setData("text/plain", item.id);
  });
  zone.addEventListener("dragover", (event) => {
    event.preventDefault();
  });
  zone.addEventListener("drop", (event) => {
    event.preventDefault();
    const id = event.dataTransfer.getData("text/plain");
    zone.append(document.getElementById(id));
  });
</script>`,
    },
    {
      table: [
        ["Part", "What it means"],
        ["`draggable=\"true\"`", "The element can be picked up"],
        ["`dragstart`", "Runs when dragging begins"],
        ["`dataTransfer`", "Carries information from the start of the drag to the drop"],
        ["`setData`, `getData`", "Put text in, and read it back at the drop"],
        ["`dragover` with `preventDefault()`", "Says that dropping is allowed here"],
        ["`drop`", "Runs when the item is let go over the zone"],
      ],
    },
    "The short names `item` and `zone` work here because a browser makes a variable for each `id`. In real projects, find elements with `document.getElementById`.",

    { heading: "When to use drag and drop" },
    {
      list: [
        "To move cards between lists, such as to do and done.",
        "To change the order of items.",
        "To let people drop files onto the page to upload them.",
        "Only as a shortcut. Give the same action with a button or a menu too.",
      ],
    },

    { heading: "Examples" },
    "Images can be dragged without any attribute. This one cannot, because `draggable` is `false`.",
    { code: `<img src="logo.png" alt="Company logo" draggable="false">` },
    "A drop zone changes its look while an item is over it, so the visitor knows where to let go.",
    {
      code: `<div id="zone">Drop here</div>
<script>
  zone.addEventListener("dragover", (event) => {
    event.preventDefault();
    zone.style.background = "#e8f1ec";
  });
  zone.addEventListener("dragleave", () => {
    zone.style.background = "";
  });
</script>`,
    },
    "Files from the computer can be dropped too. The drop event lists them in `dataTransfer.files`.",
    {
      code: `<div id="zone" style="border: 2px dashed gray; padding: 30px">
  Drop a file here
</div>
<script>
  zone.addEventListener("dragover", (event) => event.preventDefault());
  zone.addEventListener("drop", (event) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file) zone.textContent = file.name;
  });
</script>`,
    },

    { heading: "Drag events" },
    {
      table: [
        ["Event", "Happens on", "When"],
        ["`dragstart`", "The dragged item", "Dragging begins"],
        ["`drag`", "The dragged item", "Again and again while dragging"],
        ["`dragenter`", "A drop zone", "The item moves onto it"],
        ["`dragover`", "A drop zone", "Again and again while the item is over it"],
        ["`dragleave`", "A drop zone", "The item moves off it"],
        ["`drop`", "A drop zone", "The item is let go there"],
        ["`dragend`", "The dragged item", "Dragging stops, dropped or not"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Leaving `preventDefault()` out of `dragover`. The `drop` event then never runs.",
        "Leaving it out of `drop`. The browser may then open a dropped file or link instead.",
        "Writing `draggable` with no value. You must write `draggable=\"true\"`.",
        "Offering only dragging. It does not work with a keyboard, and support on touch screens is uneven.",
      ],
    },
    { note: "`dragleave` also runs when the pointer moves onto a child of the zone. If the highlight flickers, check `event.relatedTarget`, as the practice code does." },
  ],
  code: `<style>
  .box { border: 2px dashed gray; border-radius: 8px; padding: 8px; margin-bottom: 8px; }
  .box.over { background: #e8f1ec; }
  .card { background: #14452f; color: white; border-radius: 6px; padding: 8px; margin: 6px 0 0; cursor: grab; }
</style>

<div class="box"><strong>To do</strong>
  <p class="card" id="plants" draggable="true">Water the plants</p>
  <p class="card" id="book" draggable="true">Read one page</p>
</div>
<div class="box" id="done"><strong>Done</strong></div>
<button id="move">Move next card without dragging</button>

<script>
  for (const card of document.querySelectorAll(".card")) {
    card.addEventListener("dragstart", (event) => {
      event.dataTransfer.setData("text/plain", card.id);
    });
  }

  for (const box of document.querySelectorAll(".box")) {
    box.addEventListener("dragover", (event) => {
      event.preventDefault();
      box.classList.add("over");
    });
    box.addEventListener("dragleave", (event) => {
      if (!box.contains(event.relatedTarget)) box.classList.remove("over");
    });
    box.addEventListener("drop", (event) => {
      event.preventDefault();
      box.classList.remove("over");
      const card = document.getElementById(event.dataTransfer.getData("text/plain"));
      if (card) box.append(card);
    });
  }

  document.getElementById("move").addEventListener("click", () => {
    const card = document.querySelector(".box .card");
    if (card && card.parentElement.id !== "done") document.getElementById("done").append(card);
  });
</script>`,
  quiz: [
    ask("Which attribute lets a paragraph be dragged?", ["`movable=\"true\"`", "`drag=\"yes\"`", "`draggable=\"true\"`"], 2, "`draggable=\"true\"` makes the element draggable."),
    ask("What must the `dragover` handler call so a drop is allowed?", ["`preventDefault()`", "`getData()`", "`append()`"], 0, "By default, most elements refuse a drop."),
    ask("What is `dataTransfer` used for?", ["Sending the page to a server", "Carrying information from the drag to the drop", "Saving data after the page closes"], 1, "You set the data at `dragstart` and read it at `drop`."),
    ask("Why should you also offer a button for the same action?", ["Buttons make the page load faster", "Dragging does not work for keyboard users", "The `drop` event needs a button"], 1, "Everyone needs a way to do the task."),
  ],
};

export default lesson;

import { ask } from "@/content/ask";

const lesson = {
  id: "events",
  title: "Events",
  minutes: 5,
  kind: "web",
  body: [
    "An event is something that happens, like a click or typing. `addEventListener` runs your function when it does.",
    { table: [
        ["Event", "When"],
        ["`click`", "An element is clicked"],
        ["`input`", "A field changes"],
        ["`keydown`", "A key is pressed"],
        ["`submit`", "A form is sent"],
    ] },
  ],
  code: `<button id="btn">Clicked 0 times</button>
<input id="box" placeholder="Type here">
<p id="echo"></p>

<script>
  let clicks = 0;
  btn.addEventListener("click", () => {
    clicks += 1;
    btn.textContent = "Clicked " + clicks + " times";
  });
  box.addEventListener("input", (event) => {
    echo.textContent = event.target.value;
  });
</script>`,
  quiz: [
    ask("Which adds a listener?", ["`addEventListener`", "`onListen`"], 0, "It takes the event name and a function."),
    ask("What is `event.target`?", ["The element the event happened on", "The next page"], 0, "It lets you read that element."),
  ],
};

export default lesson;

import { ask } from "@/content/ask";

const lesson = {
  id: "forms-js",
  title: "Handling forms",
  minutes: 5,
  kind: "web",
  body: [
    "To handle a form yourself, listen for `submit` and call `preventDefault()` so the page does not reload.",
    { note: "Show a clear message next to the problem, not just a popup." },
  ],
  code: `<form id="form">
  <input id="email" placeholder="Email">
  <button>Join</button>
</form>
<p id="msg"></p>

<script>
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    msg.textContent = email.value.includes("@")
      ? "Thanks, " + email.value
      : "Please enter a valid email.";
  });
</script>`,
  quiz: [
    ask("What does `preventDefault` do on submit?", ["Stops the page reload", "Clears the form"], 0, "It cancels the browser's own action."),
    ask("Which event fires when a form is sent?", ["`click`", "`submit`"], 1, "`submit` also covers pressing Enter."),
  ],
};

export default lesson;

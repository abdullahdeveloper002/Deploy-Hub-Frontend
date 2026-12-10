import { ask } from "@/content/ask";

const lesson = {
  id: "responsive",
  title: "Responsive design",
  minutes: 5,
  body: [
    "A responsive page works on phones and large screens. A media query applies rules only when the screen matches a condition.",
    "A common approach is mobile first: write the phone layout, then add rules for wider screens with `min-width`.",
    { note: "Change `480px` below to see when the layout switches." },
  ],
  code: `<style>
  .cards {
    display: grid;
    gap: 10px;
    font-family: system-ui, sans-serif;
  }
  .cards div { background: #fff3e6; padding: 20px; border-radius: 8px; }

  @media (min-width: 480px) {
    .cards { grid-template-columns: 1fr 1fr 1fr; }
  }
</style>

<div class="cards">
  <div>One</div>
  <div>Two</div>
  <div>Three</div>
</div>`,
  quiz: [
    ask("What does a media query do?", ["Plays video", "Applies rules for matching screens", "Loads images"], 1, "For example, only on screens wider than `480px`."),
    ask("What is mobile first?", ["Writing the phone layout first", "Only supporting phones", "Using an app"], 0, "Then add rules for bigger screens."),
  ],
};

export default lesson;

import { ask } from "@/content/ask";

const lesson = {
  id: "audio-video",
  title: "Audio and video",
  minutes: 4,
  body: [
    "`<audio>` and `<video>` play media without extra tools. Add `controls` to show the play button and volume.",
    "Inside them, `<source>` names the file and its type. The text inside is shown only by very old browsers.",
    { list: [
        "`autoplay` starts by itself (browsers usually need `muted` too)",
        "`loop` repeats",
        "`poster` is the picture shown before a video plays",
    ] },
  ],
  code: `<audio controls>
  <source src="song.mp3" type="audio/mpeg">
  Your browser cannot play audio.
</audio>

<video controls width="260">
  <source src="movie.mp4" type="video/mp4">
</video>
<p>The players are empty because these files do not exist.</p>`,
  quiz: [
    ask("Which attribute shows the play button?", ["`controls`", "`play`"], 0, "Without `controls` there is nothing to press."),
    ask("What does `loop` do?", ["Speeds it up", "Starts again when it ends"], 1, "`loop` repeats the media."),
  ],
};

export default lesson;

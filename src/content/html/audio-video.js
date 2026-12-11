import { ask } from "@/content/ask";

const lesson = {
  id: "audio-video",
  title: "Audio and video",
  minutes: 10,
  body: [
    { definition: "The `<audio>` element plays sound and the `<video>` element plays video, right inside the page." },
    "Both work without extra tools. Add `controls` so the visitor gets buttons to play, pause and change the volume.",
    "Inside the element, `<source>` names a file and its type. You can list several, and the browser plays the first one it supports. The text inside is shown only by very old browsers that do not know the element.",

    { heading: "Syntax" },
    {
      syntax: `<video controls width="320">
  <source src="movie.mp4" type="video/mp4">
  Your browser cannot play video.
</video>`,
    },
    {
      table: [
        ["Part", "What it means"],
        ["`<video>` or `<audio>`", "The media player"],
        ["`controls`", "Shows the play button and other controls"],
        ["`src`", "The address of the media file"],
        ["`type`", "The kind of file, such as `video/mp4` or `audio/mpeg`"],
        ["The text inside", "A message for very old browsers"],
      ],
    },

    { flow: ["Browser reads video", "Checks each source", "Plays the first it can"], caption: "How the browser picks a file." },

    { heading: "When to use audio and video" },
    {
      list: [
        "To teach or show something that is easier to watch than to read.",
        "To share a podcast, a song or a voice message.",
        "For very large or popular videos, a video website that you embed with an `<iframe>` may be easier.",
      ],
    },

    { heading: "Examples" },
    "With one file, you can put `src` on the element itself. The browser shows a sound player.",
    { code: `<audio controls src="hello.mp3"></audio>` },
    "Two sources give the browser a choice. The `poster` picture is shown until the video starts.",
    {
      code: `<video controls width="320" poster="cover.jpg">
  <source src="movie.webm" type="video/webm">
  <source src="movie.mp4" type="video/mp4">
</video>`,
    },
    "A `<track>` adds captions: the words of the video shown as text, from a `.vtt` file.",
    {
      code: `<video controls src="lesson.mp4">
  <track kind="captions" src="lesson-en.vtt"
    srclang="en" label="English">
</video>`,
    },

    "`width` sets how wide the player is, and the height follows the shape of the video. This one starts by itself without sound and repeats.",
    { code: `<video src="waves.mp4" width="320" autoplay muted loop></video>` },
    "A YouTube video is not added with `<video>`. Use an `<iframe>`: press Share under the video, choose Embed and copy the code. It looks like this, with the video's own ID at the end of the address.",
    {
      code: `<iframe width="320" height="180"
  src="https://www.youtube.com/embed/VIDEO_ID"
  title="Name of the video" allowfullscreen></iframe>`,
    },

    { heading: "Media attributes" },
    {
      table: [
        ["Attribute", "What it does"],
        ["`controls`", "Shows the player buttons"],
        ["`autoplay`", "Starts by itself. Browsers usually allow this only for muted video"],
        ["`muted`", "Starts with the sound off"],
        ["`loop`", "Starts again at the end"],
        ["`poster`", "Video only. The picture shown before playing"],
        ["`preload`", "A hint about how much to load early: `none`, `metadata` or `auto`"],
        ["`playsinline`", "Video only. Asks phones to play inside the page, not full screen"],
        ["`width`, `height`", "Video only. The size in pixels"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting `controls`. An audio player is then invisible.",
        "Using `autoplay` with sound. Browsers usually block it, and visitors dislike it.",
        "A wrong file path or `type`. The player appears but cannot play.",
        "Adding very large files. They are slow and use up mobile data.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "Make a page with your own video on it, using `controls` and `width`.",
        "Replace that video with a YouTube video in an `<iframe>`.",
      ],
    },
    { note: "Add captions to videos with speech. They help deaf visitors and people who watch with the sound off." },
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
    ask("Which element adds captions to a video?", ["`<source>`", "`<track>`", "`<poster>`"], 1, "`<track>` points to a file with timed text."),
    ask("What usually lets a video autoplay?", ["Adding `loop`", "Adding `poster`", "Adding `muted`"], 2, "Browsers usually block autoplay with sound."),
  ],
};

export default lesson;

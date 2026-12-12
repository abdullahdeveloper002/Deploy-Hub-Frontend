import { ask } from "@/content/ask";

const lesson = {
  id: "first-project",
  title: "Your first project",
  minutes: 8,
  body: [
    { definition: "A Git project follows one repeating loop: edit, stage, commit, review. You repeat it for every logical change." },
    "Now put the commands together. This walkthrough builds a tiny project from nothing and ends with a commit in the history. Follow it in your own terminal.",

    { heading: "Step 1: create the project" },
    { code: "mkdir hello-git\ncd hello-git\ngit init\necho \"# Hello Git\" > README.md" },
    "`mkdir` makes the folder, `cd` moves into it, `git init` starts tracking it and `echo` creates a `README.md` file.",

    { heading: "Step 2: make changes" },
    "Add a second file, then ask Git what it sees.",
    { code: "echo \"print('hello')\" > main.py\ngit status" },
    "Both files appear as untracked, because Git has never seen them before.",

    { heading: "Step 3: stage the files" },
    { code: "git add README.md\ngit add main.py\n\n# or stage everything at once\ngit add ." },

    { heading: "Step 4: create a commit" },
    {
      code: "git commit -m \"initial commit with readme and main script\"",
    },

    { heading: "Step 5: review the history" },
    { code: "git log --oneline" },
    "You should see one commit with the message you just wrote, next to a short hash.",

    {
      flow: ["Edit", "Stage", "Commit", "Review"],
      caption: "Every project follows this loop. Repeat it for each logical change.",
    },
    {
      table: [
        ["Step", "What happens", "Command"],
        ["Edit", "Change files in the working directory. Git notices but does not save yet", "Your own tools"],
        ["Stage", "Move chosen changes into the staging area", "`git add`"],
        ["Commit", "Save a permanent snapshot with a clear message", "`git commit -m`"],
        ["Review", "Check the history to confirm it looks right", "`git log --oneline`"],
      ],
    },

    { heading: "Good commit habits" },
    {
      list: [
        "Commit when a logical piece of work is done.",
        "One idea per commit. Do not mix a bug fix with a new feature.",
        "Write messages in the present tense: `add login form`, not `added login form`.",
      ],
    },
    "A typical good flow looks like this.",
    { code: "git status\ngit add .\ngit commit -m \"add user input validation\"\ngit log --oneline -3" },

    { heading: "Common mistakes" },
    {
      list: [
        "Committing a pile of unrelated changes at once. Later nobody can tell what any of it was for.",
        "Writing past-tense or vague messages such as `stuff` or `changes`.",
        "Committing before the work is in a state that makes sense. A commit should leave the project working where possible.",
      ],
    },
    { note: "A good message completes the sentence \"If applied, this commit will...\". `add user input validation` passes that test. `updates` does not." },
  ],
  quiz: [
    ask("What is the loop every Git project follows?", ["Commit, edit, push, delete", "Edit, stage, commit, review", "Review, delete, edit, stage"], 1, "Edit, stage, commit, review, and then repeat."),
    ask("Which commit message follows the habit shown here?", ["`added login form`", "`stuff`", "`add login form`"], 2, "Use the present tense and say what the change does."),
    ask("A new file was just created. What does `git status` show?", ["Untracked", "Committed", "Ignored"], 0, "Git has never tracked it, so it is untracked until you add it."),
    ask("How many ideas should one commit hold?", ["As many as the day's work", "One", "Exactly three"], 1, "One idea per commit keeps history easy to read and undo."),
  ],
};

export default lesson;

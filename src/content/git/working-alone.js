import { ask } from "@/content/ask";

const lesson = {
  id: "working-alone",
  title: "Working alone with Git",
  minutes: 7,
  body: [
    { definition: "Working alone with Git means using it on a personal project with no team. It acts as your safety net and your project diary." },
    "Even if nobody else touches the code, Git is worth it. You can undo a bad change, try an idea on a branch without breaking the working code, see what you changed and when, and keep a backup on GitHub.",

    { heading: "A typical day" },
    {
      flow: ["Start: status and pull", "Work: add and commit often", "Finish: push a backup"],
      caption: "Pull once in the morning, commit many times during the day, push at the end.",
    },
    {
      code: `# morning: start work
git status
git pull origin main

# during the day (multiple times)
git add .
git commit -m "add chart to dashboard"

# end of day: back up to GitHub
git push origin main`,
    },
    "`git pull` matters even when you work alone. You may work from two computers, or edit a file on GitHub. Pulling first keeps those copies in step.",

    { heading: "Rolling back changes" },
    "How you undo depends on how far the change has gone. This lesson shows the three everyday cases. The lesson Undoing mistakes covers them all in detail.",
    {
      table: [
        ["Command", "What it does", "Safe?"],
        ["`git restore <file>`", "Throws away unstaged edits to one file and restores its last committed version", "No, the edits are lost"],
        ["`git restore .`", "Throws away all unstaged edits in the working directory", "No, the edits are lost"],
        ["`git reset --soft HEAD~1`", "Undoes the latest commit but keeps its changes staged, so you can commit again", "Yes, nothing is lost"],
      ],
    },
    {
      code: `git restore filename.py
git restore .
git reset --soft HEAD~1`,
    },
    { note: "Before a restore, run `git diff` to see exactly what you are about to throw away. Restored edits cannot be brought back, because they were never committed." },

    { heading: "Tracking your progress" },
    "The history is a diary you can search. These commands answer the questions you ask most often.",
    { syntax: `git log --oneline --since="<when>"
git log --oneline -- <file>
git diff` },
    {
      table: [
        ["Part", "What it means"],
        ["`--since=\"1 day ago\"`", "Only commits made after that time"],
        ["`-- <file>`", "Only commits that changed this file"],
        ["`git diff`", "Line-by-line changes between your working directory and the last commit"],
      ],
    },
    {
      code: `# what changed since yesterday
git log --oneline --since="1 day ago"

# which commits touched a file
git log --oneline -- filename.py

# see the actual code changes
git diff`,
    },

    { heading: "Why this is worth it" },
    {
      list: [
        "Mistakes become cheap, because you can go back.",
        "Branches let you try risky ideas while the main code stays working.",
        "The log shows what you changed and when, which helps when you return to a project after weeks.",
        "Pushing to GitHub gives you an off-site backup.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Never committing during the day, then having one huge commit at night that nobody can read.",
        "Running `git restore .` without looking at `git diff` first.",
        "Working directly on `main` for risky experiments. Use a branch.",
        "Forgetting to push, so the only copy lives on one laptop.",
      ],
    },
  ],
  quiz: [
    ask("Which command throws away unstaged edits to one file?", ["`git reset --soft HEAD~1`", "`git restore <file>`", "`git log`"], 1, "`git restore` puts the file back to its last committed version."),
    ask("What does `git reset --soft HEAD~1` do?", ["Deletes the project", "Undoes the last commit but keeps its changes staged", "Pushes to GitHub"], 1, "`--soft` keeps your work, so you can commit again."),
    ask("Which command shows commits from the last day?", ["`git status -s`", "`git pull`", "`git log --oneline --since=\"1 day ago\"`"], 2, "`--since` limits the log to recent commits."),
    ask("Why push to GitHub when working alone?", ["It is required to commit", "It gives you a backup", "It makes commits faster"], 1, "A second copy survives a broken or lost computer."),
  ],
};

export default lesson;

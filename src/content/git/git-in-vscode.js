import { ask } from "@/content/ask";

const lesson = {
  id: "git-in-vscode",
  title: "Git in VS Code",
  minutes: 7,
  body: [
    { definition: "VS Code has Git built in. Its Source Control panel shows your changed files, the staging area and a box for the commit message, so you can commit without leaving your code." },
    "Every click maps to a real Git command underneath. If you know the commands, the panel is just a faster way to use them.",

    { heading: "Open Source Control" },
    {
      table: [
        ["System", "Shortcut"],
        ["Windows and Linux", "`Ctrl + Shift + G`"],
        ["macOS", "`Cmd + Shift + G`"],
      ],
    },

    { heading: "Stage and commit" },
    {
      list: [
        "Click the `+` next to a file to stage it.",
        "Click the `+` next to Changes to stage everything at once.",
        "Click the `-` next to a staged file to unstage it.",
        "Type a message in the box at the top of Source Control.",
        "Click the check mark to commit.",
      ],
    },
    {
      table: [
        ["In VS Code", "Terminal equivalent"],
        ["`+` next to a file", "`git add filename.py`"],
        ["`+` next to Changes", "`git add .`"],
        ["Check mark with a message", "`git commit -m \"your message\"`"],
      ],
    },

    {
      compare: [
        { title: "Message box", lines: ["Type your message here", "The check mark is `git commit`"] },
        { title: "Staged Changes", tone: "good", lines: ["Files ready for the next commit", "`-` unstages one (`git restore --staged`)"] },
        { title: "Changes", lines: ["Edited and new files", "`+` stages one (`git add`)"] },
      ],
      caption: "The Source Control panel from top to bottom. A file moves up from Changes to Staged Changes when you stage it.",
    },

    { heading: "Sync, compare and history" },
    "Click the sync icon (circular arrows) in the status bar to pull and push in one step.",
    { code: `git pull origin main
git push origin main` },
    "Click any changed file in Source Control to see a side-by-side comparison with the last commit. Right-click a file and choose Open Timeline to see all the commits that touched it.",
    {
      table: [
        ["In VS Code", "Terminal equivalent"],
        ["Click a changed file", "`git diff` and `git diff --staged`"],
        ["Open Timeline", "`git log --oneline -- filename.py`"],
      ],
    },

    { heading: "Branches" },
    "Click the branch name in the bottom-left status bar. You can create a branch or switch to another one from the list.",
    { code: `git switch -c feature/new-branch
git switch main` },

    { heading: "Resolve conflicts" },
    "VS Code shows conflicts in the file itself, with buttons above each conflicting block.",
    {
      table: [
        ["Button", "What it keeps"],
        ["Accept Current Change", "Your local version of the block"],
        ["Accept Incoming Change", "The incoming version instead"],
        ["Accept Both Changes", "Both versions, one after the other"],
      ],
    },
    "After you choose, save the file, stage it and commit, as you do for any conflict.",

    { heading: "Publish a new repository" },
    "When a project is new and local, click Publish to GitHub in Source Control. It creates the repository and pushes your commits. The terminal way is two commands.",
    { code: `git remote add origin https://github.com/username/repo.git
git push -u origin main` },

    { heading: "Git Graph extension" },
    "For a visual picture of your branches, install the Git Graph extension.",
    {
      list: [
        "Open Extensions and search for `Git Graph`, then click Install.",
        "Press `Ctrl + Shift + P` and run `Git Graph: View Git Graph`.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Clicking the check mark with an empty message, or with a vague one. The message is the history other people will read.",
        "Staging everything without looking. Open each file and read the comparison first.",
        "Using sync without knowing it also pushes. Pull and push are both happening.",
        "Resolving a conflict by accepting a side without reading the other one.",
      ],
    },
    { note: "Use the panel for daily work and the terminal for anything unusual. Knowing both means a stuck panel never stops you." },
  ],
  quiz: [
    ask("Which shortcut opens Source Control on Windows?", ["`Ctrl + Shift + G`", "`Cmd + Shift + G`", "`Ctrl + G`"], 0, "On macOS it is `Cmd + Shift + G`."),
    ask("What does the `+` next to a file do?", ["Deletes it", "Stages it, like `git add`", "Commits it"], 1, "It moves the file to the staging area."),
    ask("What does the sync icon do?", ["Pulls and pushes in one step", "Only fetches", "Creates a branch"], 0, "It runs a pull and then a push."),
    ask("Which button keeps both sides of a conflict?", ["Accept Current Change", "Accept Incoming Change", "Accept Both Changes"], 2, "Both versions end up in the file, and you tidy them."),
  ],
};

export default lesson;

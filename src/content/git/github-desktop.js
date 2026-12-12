import { ask } from "@/content/ask";

const lesson = {
  id: "github-desktop",
  title: "GitHub Desktop",
  minutes: 7,
  body: [
    { definition: "GitHub Desktop is a free app with buttons and menus for Git. It does the same work as the commands you have learned, without typing them." },
    "It is a good first step if the terminal feels strange. You can see changed files side by side, and it is a gentle bridge to the command line. Under the hood it uses the same Git.",
    {
      list: [
        "No terminal is needed for the basic workflow.",
        "Changed files are easy to see and compare.",
        "Branches and merges are simple menu actions.",
        "It is a good stepping stone before the command line.",
      ],
    },

    { heading: "Install and sign in" },
    {
      list: [
        "Download GitHub Desktop from `desktop.github.com` and install it.",
        "Sign in with your GitHub account.",
        "Authorise the app so it can reach your repositories.",
      ],
    },

    { heading: "Clone a repository" },
    {
      list: [
        "Open the clone window: File > Clone Repository.",
        "Pick a repository from your GitHub account, or paste a URL.",
        "Choose a local path and click Clone.",
      ],
    },

    { heading: "Commit your changes" },
    {
      list: [
        "Edit your files in your code tool as usual.",
        "Look at the list of changed files in the left panel.",
        "Write a short summary of the change, and a longer description if it helps.",
        "Click Commit to main, or to the branch you are on.",
      ],
    },

    { heading: "Push, fetch and pull" },
    "These buttons are in the toolbar. The Repository menu has them too.",
    {
      flow: ["Your changes", "Local commit", "GitHub"],
      via: ["Commit to main", "Push origin"],
      caption: "Each button is one Git command: Commit is `git commit`, Push origin is `git push`, and Pull origin is `git pull`.",
    },
    {
      table: [
        ["Button", "What it does", "Terminal equivalent"],
        ["Push origin", "Sends your commits to GitHub", "`git push`"],
        ["Fetch origin", "Checks for remote changes without merging them", "`git fetch origin`"],
        ["Pull origin", "Downloads and merges remote changes into your branch", "`git pull origin main`"],
      ],
    },

    { heading: "Branches and history" },
    {
      table: [
        ["Task", "Menu path", "Terminal equivalent"],
        ["Create a branch", "Branch > New Branch", "`git switch -c <branch>`"],
        ["Change branch", "Branch > Switch Branch", "`git switch <branch>`"],
        ["Combine into the current branch", "Branch > Merge into current branch", "`git merge <branch>`"],
        ["Remove after merging", "Branch > Delete", "`git branch -d <branch>`"],
      ],
    },
    "Click the History tab to see every commit, who made it and what changed.",

    { heading: "Resolve a conflict" },
    "When a merge conflict happens, GitHub Desktop marks the conflicted files for you.",
    {
      list: [
        "Open each flagged file in your code tool.",
        "Decide which changes belong in the final version.",
        "Tell GitHub Desktop that the conflict is handled.",
        "Commit the merge to finish.",
      ],
    },

    { heading: "Publish a local repository" },
    "If your project is not on GitHub yet, use Repository > Publish repository. Choose public or private, then publish. This is the same as creating the repository on GitHub, adding `origin` and pushing.",
    { code: `git remote add origin https://github.com/username/repo-name.git
git push -u origin main` },

    { heading: "Common mistakes" },
    {
      list: [
        "Committing with an empty or vague summary. Write what changed, as you would in the terminal.",
        "Committing to `main` by accident. Check the branch name at the top before you click Commit.",
        "Pressing Push before Pull and then not understanding the rejected push. Fetch or pull first.",
        "Choosing public when you meant private for a repository with secrets in it.",
      ],
    },
    { note: "Learn the matching command for each button. The day you work on a server with only a terminal, you will already know what to type." },
  ],
  quiz: [
    ask("What does GitHub Desktop do?", ["Replaces Git completely", "Gives buttons and menus for Git actions", "Hosts your repositories"], 1, "It uses Git underneath. The hosting is GitHub."),
    ask("Which button checks for remote changes without merging them?", ["Pull origin", "Push origin", "Fetch origin"], 2, "`fetch` downloads but does not merge."),
    ask("How do you commit in GitHub Desktop?", ["Write a summary and click Commit", "Click Fork", "Open the History tab"], 0, "The summary is the commit message."),
    ask("Where do you publish a repository that is not on GitHub yet?", ["Branch > Delete", "File > Clone Repository", "Repository > Publish repository"], 2, "Then choose public or private."),
  ],
};

export default lesson;

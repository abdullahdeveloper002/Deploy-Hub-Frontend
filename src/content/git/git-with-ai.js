import { ask } from "@/content/ask";

const lesson = {
  id: "git-with-ai",
  title: "Git in the AI era",
  minutes: 7,
  body: [
    { definition: "AI coding tools can write or change many files in seconds. Git is the safety net: you commit before the AI starts, review what it changed, and roll back if the result is bad." },
    "AI makes you faster, but it can also add bugs or overwrite code that worked. Git lets you treat AI output like any other change. You can read it, commit it, or throw it away.",

    { heading: "The safe loop" },
    {
      flow: ["Commit a working state", "Let the AI edit", "Review with git diff", "Commit or roll back"],
      caption: "Always have a clean commit to return to before a big AI change.",
    },
    {
      list: [
        "Commit before the AI makes large changes, so there is a good state to return to.",
        "Review the result, then commit the parts you accept.",
        "If the result is bad, roll back.",
      ],
    },
    { code: `# 1. save a working state first
git add .
git commit -m "working state before AI refactor"

# 2. after the AI edits, review and commit
git diff
git add .
git commit -m "AI-generated dashboard layout"

# 3. roll back if the result is bad
git restore .
# or
git reset --hard HEAD~1` },
    {
      table: [
        ["Situation", "Command", "What is lost"],
        ["AI edited files, nothing committed", "`git restore .`", "Those uncommitted edits"],
        ["You committed the bad result", "`git reset --hard HEAD~1`", "The last commit and its changes"],
        ["The bad commit is already pushed", "`git revert HEAD`", "Nothing. It adds a new commit that undoes it"],
      ],
    },
    "`git reset --hard` destroys work, so use it only on commits you have not shared. For anything pushed, prefer `git revert`.",

    { heading: "Review AI code before you commit" },
    "Never commit AI output blindly. Read it like a pull request from a new colleague.",
    {
      table: [
        ["Command", "When to use it"],
        ["`git diff`", "See every line that changed"],
        ["`git diff --stat`", "See a summary, file by file"],
        ["`git diff --staged`", "Check exactly what the next commit will contain"],
      ],
    },
    {
      list: [
        "Look for files you did not expect to change.",
        "Look for deleted code that was working.",
        "Look for secrets, keys or passwords that the tool may have pasted in.",
        "Run the project and its tests before you commit, not after.",
      ],
    },

    { heading: "Commit messages from tools" },
    "Some tools suggest a commit message. Edit it so it says what really changed.",
    {
      table: [
        ["", "Message", "Why"],
        ["Bad", "`update files`", "Too vague. It tells the reader nothing"],
        ["Good", "`add input validation to signup form`", "Specific. It says what and where"],
      ],
    },

    { heading: "A daily workflow" },
    { code: `# start of session
git pull origin main
git switch -c feature/todays-work

# during the session (commit often)
git add .
git commit -m "describe each logical step"

# end of session
git push -u origin feature/todays-work
# open a pull request on GitHub` },

    { heading: "Common mistakes" },
    {
      list: [
        "Letting the AI change a lot with uncommitted work already in the folder. You cannot separate your edits from its edits afterwards.",
        "Accepting everything with `git add .` without reading `git diff`.",
        "Using `git reset --hard` on commits that others already pulled.",
        "Keeping the generic message the tool suggested.",
      ],
    },
    { note: "Small commits make AI work safer. If each step is committed, a bad step costs you one `git restore .` instead of an hour." },
  ],
  quiz: [
    ask("What should you do before an AI makes large changes?", ["Delete the branch", "Commit your working state", "Push to `main`"], 1, "A clean commit gives you a safe point to return to."),
    ask("Which command shows every line the AI changed?", ["`git diff`", "`git tag`", "`git clone`"], 0, "`git diff` shows the changes you have not staged yet."),
    ask("Which message is better?", ["`update files`", "`changes`", "`add input validation to signup form`"], 2, "Specific messages describe what and where."),
    ask("The bad AI commit is already pushed. What is safest?", ["`git reset --hard HEAD~1`", "`git revert HEAD`", "Delete the `.git` folder"], 1, "`revert` adds a new commit and does not rewrite shared history."),
  ],
};

export default lesson;

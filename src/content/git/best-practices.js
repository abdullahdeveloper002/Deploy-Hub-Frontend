import { ask } from "@/content/ask";

const lesson = {
  id: "best-practices",
  title: "Git best practices",
  minutes: 8,
  body: [
    { definition: "Git best practices are small habits that keep history clean, protect secrets and avoid most conflicts. They matter more than knowing many commands." },
    "A senior developer is not someone who knows every flag. It is someone whose history is easy to read, whose branches are short and whose repository never contains a password.",

    { heading: "Core commit habits" },
    {
      list: [
        "Commit often. Small commits are easier to review, revert and understand.",
        "Keep commits small. One logical change per commit, never unrelated fixes bundled together.",
        "Write good messages. A short summary in the present tense, for example `add email field to form`.",
      ],
    },
    "Together, these three habits make history readable and safe to roll back.",
    { code: `git commit -m "add email field to form"
git commit -m "fix null check in user parser"
git commit -m "add dark mode toggle to settings"` },

    {
      compare: [
        { title: "One big commit", tone: "bad", lines: ["Login form, header spacing and footer link together", "`git commit -am \"update files\"`", "Hard to review, and hard to undo one part"] },
        { title: "Small commits", tone: "good", lines: ["`add login form`", "`fix header spacing`", "`update footer link`", "Each one can be reviewed or reverted alone"] },
      ],
      caption: "One idea per commit keeps the history readable and safe to roll back.",
    },

    { heading: "One feature per branch" },
    "Keep each feature in its own branch, so unrelated work never mixes.",
    { code: `git switch -c feature/dark-mode
# work only on dark mode here` },

    { heading: "Pull before you push" },
    "Sync with the remote before you push. Most unnecessary conflicts come from working on an old copy.",
    { code: `git pull origin main
git push origin main` },

    { heading: "Never commit secrets" },
    "API keys, passwords and `.env` files must never enter Git history. Anyone who can read the repository can read them, and history keeps them even after you delete the file.",
    { code: `git rm --cached .env
# stops tracking the file but keeps it on your machine
echo ".env" >> .gitignore
git commit -m "remove env file from tracking"` },
    "If a secret was ever committed, rotate it at once: create a new key and disable the old one. Removing the file from Git does not undo the exposure.",

    { heading: "Use .gitignore from day one" },
    "Set it up before your first commit, so junk and secrets are never tracked.",
    { code: `echo ".env" >> .gitignore
echo "__pycache__/" >> .gitignore
echo ".DS_Store" >> .gitignore
git add .gitignore
git commit -m "add gitignore"` },

    { heading: "Review before every commit" },
    "A quick check catches mistakes before they enter history.",
    {
      list: [
        "Check what changed with `git status`.",
        "Review the actual edits with `git diff` and `git diff --staged`.",
        "Commit with a clear message: `git commit -m \"your message\"`.",
      ],
    },
    {
      table: [
        ["Command", "What it does"],
        ["`git status`", "Shows what has changed before you stage"],
        ["`git diff --staged`", "Reviews exactly what a commit will contain"],
        ["`git rm --cached file`", "Stops tracking a file without deleting it locally"],
        ["`git switch -c name`", "Creates an isolated branch for one feature"],
      ],
    },

    { heading: "Messages that help" },
    {
      table: [
        ["Weak", "Strong"],
        ["`fix`", "`fix null check in user parser`"],
        ["`update files`", "`add input validation to signup form`"],
        ["`changes`", "`add dark mode toggle to settings`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Adding `.env` to `.gitignore` after it was committed. Ignoring does not remove a file that is already tracked. Use `git rm --cached` too.",
        "Committing `node_modules` or build folders. They are large and can be rebuilt.",
        "Giant commits with a message like `work`. Nobody can review or undo them.",
        "Force-pushing a shared branch. It rewrites history for everyone.",
      ],
    },
    { note: "Before you push, ask one question: would I be happy to see this commit in a code review? If not, fix it now. It is cheap to fix locally and expensive after it is shared." },
  ],
  quiz: [
    ask("Which commit message is best?", ["`fix`", "`add email field to form`", "`stuff`"], 1, "A good message is specific and in the present tense."),
    ask("A secret key was committed. What must you do first?", ["Rotate the key", "Ignore it", "Make the repository public"], 0, "The key is exposed. Removing it from Git does not fix that."),
    ask("What does `git rm --cached .env` do?", ["Deletes `.env` from your disk", "Stops tracking it but keeps the file locally", "Pushes it to GitHub"], 1, "`--cached` leaves your copy alone."),
    ask("When should you set up `.gitignore`?", ["On day one, before the first commit", "After the project is finished", "Never"], 0, "Then junk and secrets are never tracked."),
  ],
};

export default lesson;

import { ask } from "@/content/ask";

const lesson = {
  id: "installing-git",
  title: "Installing Git",
  minutes: 5,
  body: [
    { definition: "Installing Git puts the `git` program on your computer, so you can use it from a terminal, from VS Code or from GitHub Desktop." },
    "You install Git once. The safest source is the official site, git-scm.com. Your system's package manager also works, and it makes updates easier later.",

    { heading: "Install on your system" },
    {
      table: [
        ["System", "How to install"],
        ["Windows", "Download the installer from git-scm.com and accept the default options, or use `winget`"],
        ["macOS", "Install the Xcode Command Line Tools, or use Homebrew"],
        ["Linux", "Use your package manager, for example `apt` on Debian and Ubuntu"],
      ],
    },
    "On Windows with `winget`:",
    { code: "winget install --id Git.Git -e --source winget" },
    "On macOS, either of these works:",
    { code: "xcode-select --install\n\n# or, with Homebrew\nbrew install git" },
    "On Debian or Ubuntu:",
    { code: "sudo apt update\nsudo apt install git" },

    { heading: "Check that it worked" },
    "Open a new terminal window and ask Git for its version. If you see a version number, Git is ready.",
    { code: "git --version", output: "git version 2.x.x" },
    "Your number will differ. Any recent 2.x version is fine for this course.",

    { heading: "Three ways to use Git" },
    "All three use the same Git underneath, so what you learn in one carries over to the others.",
    {
      layers: ["Your tool: command line, VS Code or GitHub Desktop", "The same Git program", "Your repository and its history"],
      caption: "Every tool talks to one Git underneath, so the history is the same whichever one you use.",
    },
    {
      table: [
        ["Way", "Good for"],
        ["Command line", "Full control. It works everywhere and is the most powerful"],
        ["VS Code", "Daily edits, with a Source Control panel next to your code"],
        ["GitHub Desktop", "Beginners who prefer buttons and a visual view"],
      ],
    },
    "This course teaches the command line first, because every other tool is a layer on top of it. When a graphical tool does something odd, the command line shows you what is really happening.",

    { heading: "Common mistakes" },
    {
      list: [
        "Testing `git --version` in a terminal that was already open before the install. Open a new one, so it picks up the new program.",
        "Skipping the official site and downloading Git from a random mirror. Use git-scm.com or your package manager.",
        "Installing a graphical tool and never learning the commands. When something breaks, the terminal is where you fix it.",
      ],
    },
    { note: "If `git --version` says the command is not found, the install did not finish or your terminal has not reloaded. Close it, open a new one and try again." },
  ],
  quiz: [
    ask("Which command checks that Git is installed?", ["`git init`", "`git status`", "`git --version`"], 2, "It prints the installed version, or an error if Git is missing."),
    ask("Where should you download Git on Windows?", ["git-scm.com", "A random file site", "GitHub issues"], 0, "The official site is the safe place to get the installer."),
    ask("Which tool installs Git on macOS?", ["`apt`", "Homebrew", "`winget`"], 1, "`brew install git` works. `apt` is for Linux and `winget` is for Windows."),
    ask("Do the three ways to use Git (terminal, VS Code, GitHub Desktop) use different Git programs?", ["Yes, three programs", "No, the same Git underneath", "Only on Linux"], 1, "They are different faces on the same Git."),
  ],
};

export default lesson;

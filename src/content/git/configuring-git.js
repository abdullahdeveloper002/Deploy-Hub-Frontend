import { ask } from "@/content/ask";

const lesson = {
  id: "configuring-git",
  title: "Configuring Git",
  minutes: 6,
  body: [
    { definition: "Git configuration is a set of settings that tell Git who you are and how it should behave. You set your name and email once, and every commit carries them." },
    "Each commit records an author. If Git does not know your name and email, it cannot label your work correctly, so this is the first thing to set up on a new machine.",

    { heading: "Set your identity" },
    "Use the same email as your GitHub account, so GitHub can link commits to you.",
    { syntax: "git config --global user.name \"<your name>\"\ngit config --global user.email \"<your email>\"" },
    {
      table: [
        ["Part", "What it means"],
        ["`git config`", "Reads or writes a Git setting"],
        ["`--global`", "Applies to every repository on this computer"],
        ["`user.name`", "The name shown on your commits"],
        ["`user.email`", "The email attached to your commits"],
      ],
    },
    { code: "git config --global user.name \"Muhammad Abdullah\"\ngit config --global user.email \"you@example.com\"" },

    { heading: "Look at your settings" },
    { code: "# all settings\ngit config --list\n\n# one value\ngit config user.name\ngit config user.email" },

    { heading: "Global and local" },
    "A setting can live in two places. The more specific one wins.",
    {
      table: [
        ["Level", "How to set it", "Applies to"],
        ["Global", "Use `--global`", "All repositories on your machine"],
        ["Local", "No flag, inside a repository", "That one project only"],
      ],
    },
    {
      layers: ["Global setting: every project on this computer", "Local setting: one project only, and it wins"],
      caption: "Git reads the most specific setting first, so a local value overrides the global one.",
    },
    "A local setting is useful when one project needs a different identity, for example a work email for a client repository.",
    { code: "cd my-project\ngit config user.email \"work@company.com\"" },

    { heading: "Useful defaults" },
    "Two more settings are worth setting once. The first names the branch that new repositories start with. The second turns on coloured output where it helps.",
    { code: "# default branch name for new repositories\ngit config --global init.defaultBranch main\n\n# coloured output\ngit config --global color.ui auto" },

    { heading: "At a glance" },
    {
      table: [
        ["Goal", "Command"],
        ["Username", "`git config --global user.name \"Name\"`"],
        ["Email", "`git config --global user.email \"e@mail.com\"`"],
        ["Default branch", "`git config --global init.defaultBranch main`"],
        ["Coloured output", "`git config --global color.ui auto`"],
        ["View all settings", "`git config --list`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting the quotes around a name that has a space, such as `\"Muhammad Abdullah\"`.",
        "Using a different email from your GitHub account, so your commits are not linked to your profile.",
        "Setting the work email globally, then committing to personal projects with it. Use a local setting for the exception.",
      ],
    },
    { note: "Commits you already made keep the name and email they had when you made them. Changing the configuration only affects new commits." },
  ],
  quiz: [
    ask("What does `--global` do?", ["Applies a setting to one project", "Applies a setting to all repositories on your machine", "Pushes the setting to GitHub"], 1, "Without the flag the setting is local to the repository you are in."),
    ask("Which command shows every setting?", ["`git config --list`", "`git config --all-users`", "`git log`"], 0, "`git config --list` prints each setting Git knows about."),
    ask("You need a work email for one client project only. What do you do?", ["Set it globally", "Set it locally inside that project", "Reinstall Git"], 1, "A local setting overrides the global one for that repository."),
    ask("Which setting names the first branch of new repositories?", ["`user.name`", "`color.ui`", "`init.defaultBranch`"], 2, "Setting it to `main` makes new repositories start on `main`."),
  ],
};

export default lesson;

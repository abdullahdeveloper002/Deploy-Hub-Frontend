import { ask } from "@/content/ask";

const lesson = {
  id: "student-library",
  title: "Project: Student library",
  minutes: 20,
  body: [
    { definition: "A small library program where students borrow and return books, built with classes and a menu." },
    "There are two classes. A `Library` looks after the books. A `Student` remembers the books they have. A menu-driven program shows a list of choices again and again until you choose to exit.",

    { heading: "The plan" },
    { tree: ["Program", ["Library", "books", "lend"], ["Student", "name", "borrow"]], caption: "Who looks after what" },
    { flow: ["Show the menu", "Read a choice", "Do the job", "Show it again"], caption: "A menu-driven program" },

    { heading: "Syntax" },
    { syntax: "class Library:\n    def __init__(self, books):\n        self.books = books\n\nwhile True:\n    choice = input(\"Choice: \")\n    if choice == \"4\":\n        break" },
    {
      table: [
        ["Part", "What it means"],
        ["`self.books`", "The books that are on the shelf now"],
        ["`while True:`", "Shows the menu again and again"],
        ["`break`", "Leaves the loop when the user chooses to exit"],
      ],
    },

    { heading: "Step 1: the library" },
    "The library can lend a book and take it back.",
    {
      code: `class Library:
    def __init__(self, books):
        self.books = books

    def lend(self, title):
        if title in self.books:
            self.books.remove(title)
            return True
        return False

    def take_back(self, title):
        self.books.append(title)

library = Library(["Python Basics", "Sea Stories"])
print(library.lend("Sea Stories"))
print(library.lend("Sea Stories"))
print(library.books)`,
      output: "True\nFalse\n['Python Basics']",
    },

    { heading: "Step 2: the student" },
    "The student asks the library. The student does not change the shelf directly.",
    {
      code: `class Library:
    def __init__(self, books):
        self.books = books

    def lend(self, title):
        if title in self.books:
            self.books.remove(title)
            return True
        return False

class Student:
    def __init__(self, name):
        self.name = name
        self.borrowed = []

    def borrow(self, library, title):
        if library.lend(title):
            self.borrowed.append(title)
            print(self.name, "borrowed", title)
        else:
            print(title, "is not available")

library = Library(["Python Basics"])
student = Student("Muhammad Abdullah")
student.borrow(library, "Python Basics")
student.borrow(library, "Python Basics")`,
      output: "Muhammad Abdullah borrowed Python Basics\nPython Basics is not available",
    },

    { heading: "Step 3: the menu" },
    "`input()` does not work on this site. Put this menu below your two classes and run the file on your own computer.",
    { syntax: "library = Library([\"Python Basics\", \"Sea Stories\"])\nstudent = Student(input(\"Your name: \"))\n\nwhile True:\n    print(\"1 List  2 Borrow  3 Return  4 Exit\")\n    choice = input(\"Choice: \")\n    if choice == \"1\":\n        print(library.books)\n    elif choice == \"2\":\n        student.borrow(library, input(\"Book: \"))\n    elif choice == \"3\":\n        student.give_back(library, input(\"Book: \"))\n    elif choice == \"4\":\n        break\n    else:\n        print(\"Choose 1, 2, 3 or 4.\")" },
    "The menu calls `give_back()`. Write that method in `Student`: take the book out of `borrowed`, then call `library.take_back()`.",

    { heading: "Common mistakes" },
    {
      list: [
        "Letting a student return a book they never borrowed. Check `borrowed` first.",
        "Forgetting `break` for the exit choice. The menu never ends.",
        "Typing a title with different capital letters. Compare titles with `.lower()`.",
      ],
    },
    { note: "Test the classes first, without the menu. A menu is easy to add when the methods work." },

    { heading: "Practice" },
    {
      list: [
        "Add a menu choice that gives a new book to the library.",
        "Let one student borrow at most three books.",
        "Save the shelf in a file, so it is still there next time.",
      ],
    },
  ],
  code: `class Library:
    def __init__(self, books):
        self.books = books

class Student:
    def __init__(self, name):
        self.name = name
        self.borrowed = []

    def borrow(self, library, title):
        if title in library.books:
            library.books.remove(title)
            self.borrowed.append(title)

    def give_back(self, library, title):
        if title in self.borrowed:
            self.borrowed.remove(title)
            library.books.append(title)

library = Library(["Python Basics", "Sea Stories"])
student = Student("Muhammad Abdullah")

# Each pair is one menu choice.
for action, title in [("borrow", "Sea Stories"), ("return", "Sea Stories")]:
    if action == "borrow":
        student.borrow(library, title)
    else:
        student.give_back(library, title)
    print(action, "-> shelf:", library.books)
    print("   with student:", student.borrowed)`,
  quiz: [
    ask("What does a menu-driven program do?", ["Runs once and stops", "Shows choices until you exit", "Only reads files"], 1, "The menu repeats in a loop."),
    ask("Which class should hold the list of books on the shelf?", ["`Library`", "`Student`", "Neither"], 0, "The shelf belongs to the library."),
    ask("What stops a `while True:` menu?", ["`continue`", "`pass`", "`break`"], 2, "`break` leaves the loop."),
    ask("Why check `if title in self.books`?", ["To sort the books", "To avoid lending a book that is not there", "To count students"], 1, "`remove()` would fail for a missing title."),
  ],
};

export default lesson;

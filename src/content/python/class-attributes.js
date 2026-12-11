import { ask } from "@/content/ask";

const lesson = {
  id: "class-attributes",
  title: "Class attributes and static methods",
  minutes: 8,
  body: [
    { definition: "A class attribute belongs to the class and is shared by its objects. An instance attribute belongs to one object only." },
    "An object made from a class is also called an instance. Inside a method, `self` is the instance that the method was called on.",

    { heading: "Syntax" },
    { syntax: "class Name:\n    shared = value\n\n    def method(self):\n        return self.shared\n\n    @staticmethod\n    def helper():\n        return value" },
    {
      table: [
        ["Part", "What it means"],
        ["`shared = value`", "A class attribute, written directly in the class"],
        ["`self`", "The object. Python passes it in for you"],
        ["`@staticmethod`", "A decorator: the method below gets no `self`"],
        ["`helper()`", "A function kept in the class because it belongs to the topic"],
      ],
    },

    { heading: "When to use them" },
    {
      list: [
        "A class attribute for a value that is the same for every object, such as a company name.",
        "An instance attribute for a value that differs, such as a salary.",
        "A static method for a helper that does not need any data from the object.",
      ],
    },

    { heading: "Examples" },
    "Change the class attribute on the class, and every object sees the new value.",
    {
      code: `class Employee:
    company = "Hub Labs"

first = Employee()
second = Employee()
print(first.company, "|", second.company)

Employee.company = "Bright Soft"
print(first.company, "|", second.company)`,
      output: "Hub Labs | Hub Labs\nBright Soft | Bright Soft",
    },
    "Assigning through an object does not change the class. It gives that object its own attribute, which now comes first.",
    {
      code: `class Employee:
    company = "Hub Labs"

abdullah = Employee()
sara = Employee()
abdullah.company = "Night Shift"

print(abdullah.company)
print(sara.company)
print(Employee.company)`,
      output: "Night Shift\nHub Labs\nHub Labs",
    },
    { flow: ["Read obj.company", "In the object?", "In the class?", "AttributeError"], caption: "Python searches in this order and stops at the first match." },
    "These two calls do the same thing. In the first one, Python puts the object into `self` for you.",
    {
      code: `class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    def show(self):
        print(self.name, "earns", self.salary)

worker = Employee("Muhammad Abdullah", 30000)
worker.show()
Employee.show(worker)`,
      output: "Muhammad Abdullah earns 30000\nMuhammad Abdullah earns 30000",
    },
    "A static method needs no object at all.",
    {
      code: `class Employee:
    @staticmethod
    def greet():
        print("Hello, user!")

Employee.greet()
Employee().greet()`,
      output: "Hello, user!\nHello, user!",
    },

    { heading: "Which one to use" },
    {
      table: [
        ["Thing", "Belongs to", "Gets"],
        ["Class attribute", "The class", "Nothing, it is a value"],
        ["Instance attribute", "One object", "Nothing, it is a value"],
        ["Method", "Used through an object", "`self`"],
        ["Static method", "The class", "No automatic argument"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Expecting `obj.company = ...` to change the class. It only changes that one object.",
        "Leaving `self` out of a normal method. Calling it on an object then gives a `TypeError`.",
        "Using `self` inside a static method. A static method does not receive it.",
      ],
    },
    { note: "The name `self` is only a habit, but Python programmers follow it. Keep it." },

    { heading: "Practice" },
    {
      list: [
        "Make a class with a class attribute `a`. Make an object and set `object.a = 0`. Print the attribute on the class. Did it change?",
        "Add a static method that greets the user to your `Calculator` class from the Classes lesson.",
        "Rename `self` to `slf` in one method and run it. Why does it still work?",
      ],
    },
  ],
  code: `class Student:
    school = "City School"

    def __init__(self, name):
        self.name = name

    def show(self):
        print(self.name, "-", self.school)

    @staticmethod
    def greet():
        print("Welcome!")

one = Student("Muhammad Abdullah")
two = Student("Sara")
two.school = "Hill School"

Student.greet()
one.show()
two.show()`,
  quiz: [
    ask("Where is a class attribute written?", ["Only inside `__init__`", "Directly inside the class", "Outside the class"], 1, "It belongs to the class itself."),
    ask("`obj.x = 5` where `x` is a class attribute. What happens?", ["The object gets its own `x`", "The class `x` changes", "An error"], 0, "Assigning through an object creates an instance attribute."),
    ask("`user.show()` is the same as which line?", ["`show.user()`", "`User.show()`", "`User.show(user)`"], 2, "Python passes the object as `self`."),
    ask("Which decorator makes a method that gets no `self`?", ["`@static`", "`@staticmethod`", "`@noself`"], 1, "It is written on the line above the method."),
  ],
};

export default lesson;

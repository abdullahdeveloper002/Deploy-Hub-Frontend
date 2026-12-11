import { ask } from "@/content/ask";

const lesson = {
  id: "properties-operators",
  title: "Properties and operators",
  minutes: 10,
  body: [
    { definition: "Decorators and special methods let your own class act like a built-in type." },
    "A decorator is a line starting with `@` that changes how the method below it works. Special methods have two underscores on each side. People call them dunder methods, short for double underscore.",

    { heading: "Syntax" },
    { syntax: "class Name:\n    @classmethod\n    def make(cls, value):\n        return cls(value)\n\n    @property\n    def value(self):\n        return self._value\n\n    @value.setter\n    def value(self, new):\n        self._value = new\n\n    def __add__(self, other):\n        ..." },
    {
      table: [
        ["Part", "What it means"],
        ["`@classmethod`", "The method receives the class, as `cls`, instead of an object"],
        ["`@property`", "A method you read like an attribute, without brackets. It is the getter"],
        ["`@value.setter`", "Runs when you assign to that attribute"],
        ["`__add__`", "Runs when you use `+` on your objects"],
      ],
    },

    { heading: "When to use them" },
    {
      list: [
        "A class method to change a class attribute, or to build an object in another way.",
        "A property for a value that is worked out from other values.",
        "A setter to check or convert a value when someone assigns it.",
        "Operator methods when adding or comparing your objects makes sense.",
      ],
    },

    { heading: "Class methods" },
    "A class method belongs to the class, not to one object.",
    {
      code: `class Employee:
    company = "Hub Labs"

    @classmethod
    def rename(cls, new_name):
        cls.company = new_name

worker = Employee()
worker.rename("Bright Soft")
print(Employee.company)
print(worker.company)`,
      output: "Bright Soft\nBright Soft",
    },

    { heading: "Properties and setters" },
    "`full_name` is not stored. It is built each time you read it. The setter splits a new value into its parts.",
    {
      code: `class Person:
    def __init__(self, first, last):
        self.first = first
        self.last = last

    @property
    def full_name(self):
        return f"{self.first} {self.last}"

    @full_name.setter
    def full_name(self, value):
        self.first, self.last = value.split(" ", 1)

person = Person("Muhammad", "Abdullah")
print(person.full_name)
person.full_name = "Sara Khan"
print(person.first)
print(person.last)`,
      output: "Muhammad Abdullah\nSara\nKhan",
    },

    { heading: "Operator overloading" },
    "Giving an operator a meaning for your own class is called overloading. Python turns the operator into a method call.",
    { flow: ["p1 + p2", "p1.__add__(p2)", "returns a result"], caption: "What Python does for the + sign" },
    {
      code: `class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __add__(self, other):
        return Point(self.x + other.x, self.y + other.y)

    def __str__(self):
        return f"({self.x}, {self.y})"

print(Point(1, 2) + Point(3, 4))`,
      output: "(4, 6)",
    },
    "`__str__` chooses the text that `print()` and `str()` show. `__len__` chooses what `len()` returns.",
    {
      code: `class Playlist:
    def __init__(self, songs):
        self.songs = songs

    def __len__(self):
        return len(self.songs)

    def __str__(self):
        return "Playlist: " + ", ".join(self.songs)

mix = Playlist(["Rain", "River"])
print(len(mix))
print(mix)`,
      output: "2\nPlaylist: Rain, River",
    },

    { heading: "Operator methods" },
    {
      table: [
        ["You write", "Python calls"],
        ["`a + b`", "`a.__add__(b)`"],
        ["`a - b`", "`a.__sub__(b)`"],
        ["`a * b`", "`a.__mul__(b)`"],
        ["`a / b`", "`a.__truediv__(b)`"],
        ["`a // b`", "`a.__floordiv__(b)`"],
        ["`a == b`", "`a.__eq__(b)`"],
        ["`str(a)`", "`a.__str__()`"],
        ["`len(a)`", "`a.__len__()`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing brackets after a property: `person.full_name()` tries to call the text and gives a `TypeError`.",
        "Using the same name for the property and the stored attribute. It calls itself until a `RecursionError`.",
        "Making `+` change one of the two objects. Return a new object instead.",
      ],
    },
    { note: "Overload an operator only when its meaning is obvious. `money + money` is clear, `user * user` is not." },

    { heading: "Practice" },
    {
      list: [
        "Give an `Employee` a `salary` and an `increment` percentage. Add a property `salary_after_increment`, with a setter that works out the increment from a new final salary.",
        "Write a `Complex` class for complex numbers, with `+` and `*`.",
        "Write a `Vector` class for `n` numbers, where `+` adds two vectors and `*` gives the dot product.",
        "Add `__str__` so a vector of three numbers prints like `7i + 8j + 10k`.",
        "Add `__len__` to `Vector` so `len()` gives its number of dimensions.",
      ],
    },
  ],
  code: `class Money:
    def __init__(self, amount):
        self.amount = amount

    @property
    def with_tax(self):
        return self.amount + self.amount * 10 // 100

    def __add__(self, other):
        return Money(self.amount + other.amount)

    def __str__(self):
        return f"Rs {self.amount}"

total = Money(200) + Money(300)
print(total)
print(total.with_tax)`,
  quiz: [
    ask("How do you read a property called `age`?", ["`person.age()`", "`person.age`", "`person[age]`"], 1, "A property is read like an attribute."),
    ask("What does a class method receive first?", ["The class", "The object", "Nothing"], 0, "It is usually named `cls`."),
    ask("Which method does `a + b` call?", ["`__plus__`", "`__sum__`", "`__add__`"], 2, "`+` calls `__add__` on the left object."),
    ask("Which method controls `len(obj)`?", ["`__size__`", "`__len__`", "`__str__`"], 1, "`len()` calls `__len__`."),
  ],
};

export default lesson;

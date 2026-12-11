import { ask } from "@/content/ask";

const lesson = {
  id: "classes",
  title: "Classes",
  minutes: 7,
  body: [
    { definition: "A class is a plan for making objects that have the same kind of data and methods. Each object made from it is called an instance." },
    "A class is a template for objects. `constructor` sets up each new one, and `extends` builds on another class.",
    "A method is written once in the class and shared by every instance.",

    { heading: "Syntax" },
    { syntax: "class Name extends Parent {\n  field = value;\n\n  constructor(parameter) {\n    super(parameter);\n    this.property = parameter;\n  }\n\n  method() {\n    return this.property;\n  }\n}\n\nconst object = new Name(argument);" },
    {
      table: [
        ["Part", "What it means"],
        ["`class Name`", "Creates the class. Names usually start with a capital letter"],
        ["`extends Parent`", "Optional. Takes over the methods of another class"],
        ["`field = value`", "A property that every instance starts with"],
        ["`constructor`", "Runs once for each new object"],
        ["`super(...)`", "Runs the parent's constructor"],
        ["`new Name()`", "Makes an instance"],
      ],
    },

    { heading: "When to use classes" },
    {
      list: [
        "When you need many objects of the same kind, such as users or game pieces.",
        "When data and the actions on it belong together.",
        "When one kind of thing is a special version of another.",
      ],
    },

    { heading: "Examples" },
    "Each instance has its own data.",
    {
      code: `class Counter {
  count = 0;

  add() {
    this.count += 1;
  }
}

const a = new Counter();
const b = new Counter();
a.add();
a.add();
console.log(a.count, b.count);
console.log(a instanceof Counter);`,
      output: "2 0\ntrue",
    },
    "A `#` makes a field private. A getter is a method that you read like a property.",
    {
      code: `class Account {
  #balance = 0;

  deposit(amount) {
    if (amount > 0) this.#balance += amount;
  }

  get balance() {
    return this.#balance;
  }
}

const account = new Account();
account.deposit(50);
account.deposit(-10);
console.log(account.balance);`,
      output: "50",
    },
    "In a child class, `super` reaches the parent. A `static` method is called on the class itself.",
    {
      code: `class Shape {
  constructor(name) {
    this.name = name;
  }
  describe() {
    return "A " + this.name;
  }
}

class Square extends Shape {
  constructor(side) {
    super("square");
    this.side = side;
  }
  describe() {
    return super.describe() + " with side " + this.side;
  }
  static unit() {
    return new Square(1);
  }
}

console.log(new Square(4).describe());
console.log(Square.unit().describe());`,
      output: "A square with side 4\nA square with side 1",
    },

    { heading: "Class keyword reference" },
    {
      table: [
        ["Keyword", "What it does"],
        ["`class`", "Declares a class"],
        ["`constructor`", "Sets up a new instance"],
        ["`new`", "Creates an instance"],
        ["`extends`", "Inherits from a parent class"],
        ["`super`", "Reaches the parent's constructor or methods"],
        ["`static`", "Belongs to the class, not to instances"],
        ["`get` / `set`", "Methods used like properties"],
        ["`#name`", "A private field or method"],
        ["`instanceof`", "Checks whether an object comes from a class"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting `new`. Calling a class like a function throws a `TypeError`.",
        "Using `this` in a child constructor before calling `super()`.",
        "Putting commas between methods. A class body does not use them.",
        "Using a class before the line that declares it.",
      ],
    },
    { note: "If you only need one object, a plain object with `{ }` is simpler than a class." },
  ],
  code: `class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    return \`\${this.name} makes a sound\`;
  }
}

class Dog extends Animal {
  speak() {
    return \`\${this.name} barks\`;
  }
}

console.log(new Animal("Generic").speak());
console.log(new Dog("Rex").speak());`,
  quiz: [
    ask("What does `constructor` do?", ["Sets up a new object", "Deletes it"], 0, "It runs when you use `new`."),
    ask("What does `extends` mean?", ["Inherit from a class", "Make it bigger"], 0, "`Dog` gets what `Animal` has."),
    ask("Which keyword creates an instance of a class?", ["`make`", "`class`", "`new`"], 2, "`new Dog(\"Rex\")` builds one object."),
    ask("What must a child constructor call before using `this`?", ["`this()`", "`super()`", "`new()`"], 1, "`super()` runs the parent constructor."),
  ],
};

export default lesson;

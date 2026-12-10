import { ask } from "@/content/ask";

const lesson = {
  id: "classes",
  title: "Classes",
  minutes: 5,
  body: [
    "A class is a template for objects. `constructor` sets up each new one, and `extends` builds on another class.",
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
  ],
};

export default lesson;

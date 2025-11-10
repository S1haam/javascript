// allowing objects to share same methods but behave differrently 

class Animal {
  speak() {
    console.log("Animal makes a sound.");
  }
}

class Dog extends Animal {
  speak() {
    console.log("Woof! Woof!");
  }
}

class Cat extends Animal {
  speak() {
    console.log("Meow!");
  }
}

class Cow extends Animal {
  speak() {
    console.log("Moo!");
  }
}

// polymorphism in action
const animals = [new Dog(), new Cat(), new Cow(), new Animal()];

animals.forEach((animal) => {
  animal.speak();
});

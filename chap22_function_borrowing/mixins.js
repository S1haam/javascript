// A mixin is a way to add reusable functionality to multiple classes without using inheritance
// Mixin object
const canEat = {
  eat() {
    console.log(`${this.name} is eating.`);
  }
};

const canSleep = {
  sleep() {
    console.log(`${this.name} is sleeping.`);
  }
};

// Class
class Person {
  constructor(name) {
    this.name = name;
  }
}

// Add mixins
Object.assign(Person.prototype, canEat, canSleep);

const person = new Person("Alice");
person.eat();   // Alice is eating.
person.sleep(); // Alice is sleeping.

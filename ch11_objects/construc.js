// Constructor function for creating Person objects
function Person(firstName, lastName, age, hobby) {
  this.firstName = firstName;
  this.lastName = lastName;
  this.age = age;
  this.hobby = hobby;
  this.describe = function () {
    console.log(
      `${this.firstName} ${this.lastName} is ${this.age} years old and enjoys ${this.hobby}.`
    );
  };
}

// Create 3 people using 'new' keyword
const person1 = new Person("Alice", "Brown", 21, "painting");
const person2 = new Person("Ben", "Johnson", 25, "football");
const person3 = new Person("Chloe", "Smith", 23, "reading");

person1.describe();
person2.describe();
person3.describe();

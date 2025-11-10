// calling the parent constuc
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  introduce() {
    console.log(`Hi, I'm ${this.name}, and I'm ${this.age} years old.`);
  }
}

class Student extends Person {
  constructor(name, age, course) {
    super(name, age); //  call parent constructor first
    this.course = course;
  }

  study() {
    console.log(`${this.name} is studying ${this.course}.`);
  }
}

const student1 = new Student("Sihaam", 21, "Web Development");
student1.introduce(); // from Person class
student1.study(); // from Student class

// calling parent method
class Animal {
  speak() {
    console.log("The animal makes a sound.");
  }
}

class Dog extends Animal {
  speak() {
    super.speak(); // call parent method
    console.log("The dog barks.");
  }
}

const dog = new Dog();
dog.speak();

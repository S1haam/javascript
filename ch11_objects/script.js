// Creating 3 people using object literals
const person1 = {
  firstName: "Alice",
  lastName: "Brown",
  age: 21,
  hobby: "painting",
  fullName: function () {
    return this.firstName + " " + this.lastName;
  },
};

const person2 = {
  firstName: "Ben",
  lastName: "Johnson",
  age: 25,
  hobby: "football",
  fullName: function () {
    return this.firstName + " " + this.lastName;
  },
};

const person3 = {
  firstName: "Chloe",
  lastName: "Smith",
  age: 23,
  hobby: "reading",
  fullName: function () {
    return this.firstName + " " + this.lastName;
  },
};

// person1.age = 1
// delete person1.firstName
// console.log(person1);

// Accessing data
console.log(person1.fullName(), "is", person1.age, "and loves", person1.hobby);
console.log(person2.fullName(), "is", person2.age, "and loves", person2.hobby);
console.log(person3.fullName(), "is", person3.age, "and loves", person3.hobby);

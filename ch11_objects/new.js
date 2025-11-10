// Creating person objects using new Object()
const person1 = new Object();
person1.firstName = "Alice";
person1.lastName = "Brown";
person1.age = 21;
person1.hobby = "painting";

const person2 = new Object();
person2.firstName = "Ben";
person2.lastName = "Johnson";
person2.age = 25;
person2.hobby = "football";

const person3 = new Object();
person3.firstName = "Chloe";
person3.lastName = "Smith";
person3.age = 23;
person3.hobby = "reading";

// Accessing using dot and square bracket
console.log(person1.firstName, "likes", person1["hobby"]);
console.log(person2.firstName, "is", person2.age, "years old");
console.log(person3["firstName"], "enjoys", person3["hobby"]);

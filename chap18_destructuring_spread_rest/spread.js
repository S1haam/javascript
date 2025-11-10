// // copy an array
// const fruits = ["apple", "banana", "cherry"];
// const moreFruits = [...fruits]; // makes a copy

// console.log(moreFruits);

// combining arrays
// const fruits = ["apple", "banana"];
// const veggies = ["carrot", "broccoli"];
// const food = [...fruits, ...veggies];

// console.log(food);

// // adding new items
// const numbers = [1, 2, 3];
// const newNumbers = [0, ...numbers, 4];

// console.log(newNumbers);

// // copy an object
// const person = { name: "Sihaam", age: 21 };
// const updatedPerson = { ...person, city: "London" };

// console.log(updatedPerson);


// // using in a function
// function add(a, b, c) {
//   return a + b + c;
// }

// const nums = [2, 4, 6];
// console.log(add(...nums));

//  converting string into an array
const word = "hello";
const letters = [...word];

console.log(letters);
// Output: ["h", "e", "l", "l", "o"]



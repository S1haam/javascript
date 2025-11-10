// in functions-collecting extra arguments
// function showNumbers(...numbers) {
//   console.log(numbers);
// }

// showNumbers(1, 2, 3, 4, 5);

// normal + rest param
// function greet(first, ...others) {
//   console.log("Main person:", first);
//   console.log("Others:", others);
// }

greet("Sihaam", "Ali", "Muna", "John");


// in destructing arrays
// const colors = ["red", "green", "blue", "yellow", "pink"];

// const [first, second, ...rest] = colors;

// console.log(first);  // red
// console.log(second); // green
// console.log(rest);   // ["blue", "yellow", "pink"]

// in objects
// const person = { name: "Sihaam", age: 21, city: "London", hobby: "coding" };

// const { name, ...details } = person;

// console.log(name);     // "Sihaam"
// console.log(details);  // { age: 21, city: "London", hobby: "coding" }

// with math func
function sum(...numbers) {
  let total = 0;
  for (let num of numbers) {
    total += num;
  }
  return total;
}

console.log(sum(2, 4, 6, 8)); 

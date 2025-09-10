// CONST EXAMPLE
const pi = 3.14;
console.log(pi); // 3.14

//  Reassignment not allowed
// pi = 3.14159; // Error

if (true) {
  const inside = "block scoped";
  console.log(inside); // works here
}
// console.log(inside); //  Error: not defined

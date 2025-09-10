// GLOBAL SCOPE
var globalVar = "I am global";

function testGlobal() {
  console.log(globalVar); // accessible
}
testGlobal();

console.log(globalVar); // accessible everywhere

function testFunctionScope() {
  var funcVar = "I am inside function";
  console.log(funcVar); // works here
}
// console.log(funcVar); //  Error: not defined

if (true) {
  let blockLet = "I am block scoped (let)";
  const blockConst = "I am block scoped (const)";
  console.log(blockLet);   // works
  console.log(blockConst); // works
}
// console.log(blockLet);   //  Error
// console.log(blockConst); //  Error

if (true) {
  var testVar = "var escapes the block";
  let testLet = "let stays inside the block";
}
console.log(testVar); //  works
// console.log(testLet); //  Error

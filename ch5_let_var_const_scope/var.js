// VAR EXAMPLE
var name = "Ali";
console.log(name); // Ali

name = "Amina"; // allowed
console.log(name); // Amina

if (true) {
  var country = "Somalia";
  console.log(country); // works here
}
console.log(country); //  still works outside block (function-scoped)

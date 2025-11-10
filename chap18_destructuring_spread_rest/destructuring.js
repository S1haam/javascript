let person = {
  name: "si",
  age: 29,
  occupation: "sales",
};
// console.log(person.age);
// console.log(person ["age"]);

// destructuring
let { occupation } = person;
console.log(occupation);

let listOfNames = ["bob", "smith", "farah", "chris", "jenny"];
// let oneName = listOfNames[0];
// console.log(oneName);

let [, , ,oneName] = listOfNames;
console.log(oneName);

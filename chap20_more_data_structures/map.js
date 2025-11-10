// // Create a new empty map
// const user = new Map();

// console.log(user);


// // add items
// user.set("name", "Sihaam");
// user.set("age", 21);
// user.set("city", "London");

// console.log(user);
// // can be chanined
// user.set("hobby", "Coding").set("country", "UK");

// // get a value
// console.log(user.get("name")); // Output: Sihaam
// console.log(user.get("city")); // Output: London
// console.log(user.get("email")); // Output: undefined (doesn’t exist)

// // check if exists
// console.log(user.has("age")); // true
// console.log(user.has("email")); // false

// // delete 
// user.delete("country");
// console.log(user);
// // Output: Map(4) {"name" => "Sihaam", "age" => 21, "city" => "London", "hobby" => "Coding"}

// // clear all
// user.clear();
// console.log(user); // Output: Map(0) {}


// // size?
// const map = new Map();
// map.set("a", 1).set("b", 2).set("c", 3);

// console.log(map.size); // Output: 3


// // iterates through

// // all keys
// for (let key of map.keys()) {
//   console.log(key);
// }
// // Output: a, b, c

// // all values
// for (let value of map.values()) {
//   console.log(value);
// }
// // Output: 1, 2, 3


// // key value pairs
// for (let [key, value] of map.entries()) {
//   console.log(`${key} = ${value}`);
// }


// // covert object and map
// // Object to Map
// const obj = { name: "Sihaam", city: "London" };
// const newMap = new Map(Object.entries(obj));
// console.log(newMap); // Map(2) {"name" => "Sihaam", "city" => "London"}

// // Map to Object
// const newObj = Object.fromEntries(newMap);
// console.log(newObj); // { name: "Sihaam", city: "London" }



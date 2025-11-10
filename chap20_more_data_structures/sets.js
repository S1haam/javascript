// // create a set
// const letters = new Set();
// console.log(letters); 
// // Output: Set(0) {}
// // with array
// const nums = new Set([1, 2, 3, 3, 2]);
// console.log(nums); 
// // Output: Set(3) {1, 2, 3}


// // add value
// letters.add("a");
// letters.add("b");
// letters.add("c");
// letters.add("a"); // duplicate ignored

// console.log(letters);
// // Output: Set(3) {"a", "b", "c"}

// // remove value
// letters.delete("b");
// console.log(letters);
// // Output: Set(2) {"a", "c"}


// // check if exists
// console.log(letters.has("a")); // true
// console.log(letters.has("b")); // false


// // remove all
// letters.clear();
// console.log(letters); // Output: Set(0) {}


// // size?
// const fruits = new Set(["apple", "banana", "cherry"]);
// console.log(fruits.size); // Output: 3

// // iterates through

// // for..of
// for (let fruit of fruits) {
//   console.log(fruit);
// }
// // Output:
// // apple
// // banana
// // cherry

// // forEach
// fruits.forEach((fruit) => console.log(fruit));



// // remove duplicates
// const numbers = [1, 2, 2, 3, 3, 4, 5];
// const uniqueNumbers = [...new Set(numbers)];

// console.log(uniqueNumbers); // [1, 2, 3, 4, 5]


// // set opeations
// const setA = new Set([1, 2, 3]);
// const setB = new Set([3, 4, 5]);

// // Union
// const union = new Set([...setA, ...setB]);
// console.log(union); // Set(5) {1, 2, 3, 4, 5}

// // Intersection
// const intersection = new Set([...setA].filter(x => setB.has(x)));
// console.log(intersection); // Set(1) {3}

// // Difference
// const difference = new Set([...setA].filter(x => !setB.has(x)));
// console.log(difference); // Set(2) {1, 2}


// //VARIABLES & DATA TYPES

// // Create a variable myName with value "Sihaam" 
// // and a variable myAge with value 20. Print:
// //"Hello, my name is Sihaam and I am 20 years old."

// let myName = "Sihaam";
// let myAge = 20;
// console.log(`Hello my name is ${myName} and I am ${myAge} years old`);
// console.log("Hello my name is " + myName + " and I am " + myAge + " years old ");

// // //Create variables:
// // productName = "Laptop"
// // price = 1200
// // isAvailable = true
// // Print: "The product Laptop 
// // costs 1200 and it is available" (use "unavailable" 
// // if isAvailable is false).

// let productName = "Laptop"
// let price = 1200
// let isAvailable = true
// console.log(`The product ${productName} costs ${price} and is ${isAvailable ? "available" : "unavailable"} `);

//FUNCTIONS

//Write a function sayHello(name) that returns 
// "Hello, Sihaam!" when called with "Sihaam".

// function sayHello(name) {
//     return `Hello, ${name}!`;
// }
// console.log(sayHello ("Sihaam"));


// //Write a function rectangleArea(length, width) that returns the area. 
// // Call it with length = 7 and width = 3.

// function rectangleArea(length, width) {
//     return length * width;
// }
// console.log(rectangleArea(7, 3));


// Write a function isEvenAndLarge(num) that returns true
//  if a number is even AND greater than 10. 
// Test it with num = 12 and num = 8.

// function isEvenAndLarge(num) {
//     return num % 2 == 0 && num > 10;
// }
// console.log(isEvenAndLarge(12, 8));




//OPERATORS

//Create num1 = 10 and num2 = 5.
//Print their sum
//Check if num1 is greater than num2

// let num1 = 10
// let num2 = 5
// console.log(num1 + num2);
// console.log(num1 > num2);

//Check if num = 12 is even AND greater than 10. 
// Print the result (true or false).
 
// let num = 12
// console.log(num % 2 === 0 && num > 10);

// Check if num = 15 is divisible by 3, 5, or both.
//  Print "Fizz" for 3, "Buzz" for 5, "FizzBuzz" for both, 
// else print the number.

// let num = 15;
// if (num % 3 === 0 && num % 5 === 0 ) {
//     console.log("FizzBuzz");
// } else if (num % 3 === 0) {
//     console.log(Fizz);
// } else if (num % 5 === 0) {
//     console.log("Buzz");
// }


// LET/VAR/CONST/SCOPE

// Declare let city = "London", change it to "Manchester"
//  and print it.

// let city = "London"
// city = "Manchester"
// console.log(city);

// Show the difference between var (function-scoped) 
// and let (block-scoped):

// if (true) {
//     var x = 15;
//     let y = 20;
// }
// // console.log(x);
// console.log(y); //error

// CONDITIONAL STATEMENTS

// Check if number = -8 is positive, negative, or zero.
//  Print the result.

// let num = -8;
// if (num = 0) {
//     console.log("zero");
// }
// else if (num > 0) {
//     console.log("positive");
// }
// else  {
//     console.log("negative");
// }

// Check a student’s grade:
//score = 85
// If score ≥ 90 → "A"
// 80–89 → "B"
// 70–79 → "C"
// <70 → "Fail"

// let score = 85
// if (score >= 90) {
//     console.log("A");
// }
// else if (score >= 80) {
//     console.log("B");
// }
// else if (score >= 70) {
//     console.log("C");
// }
// else {
//     console.log("Fail");
// }

// Check if a number num = 12 is even and greater than 10.
//  Print "Even & large", "Even & small", "Odd & large", "Odd & small".

// let num = 12
// if (num % 2 === 0 && num > 10) {
//     console.log("Even & large");
// }
// else if (num % 2 === 0) {
//     console.log("Even & small");
// }
// else if (num > 10) {
//     console.log("Odd & large");
// } else {
//     console.log("odd & small");
// }



//MIXED TOPICS
//Write a function calculateTotal(price, quantity, discount) that:
// Calculates total = price * quantity
// Applies a discount (%)
// Returns the final total
// Call it with: price = 150, quantity = 4, discount = 20

// function calculateTotal(price, quantity, discount) {
//     let total = price * quantity;
//     total = total - (total * discount / 100);
//     return total;
// }
// console.log(calculateTotal(150, 4, 20));

// Write a function checkNumber(num) that:
// Prints "Even & large" if even and >10
// "Even & small" if even and ≤10
// "Odd & large" if odd and >10
// "Odd & small" if odd and ≤10
// Test with num = 12, num = 7, num = 15, num = 4.

// function checkNumber(num) {
//     if (num % 2 === 0 && num > 10) {
//         console.log("Even & large");
//     } else if (num % 2 === 0) {
//         console.log("Even & small");
//     } else if (num > 10) {
//         console.log("odd & large");
//     } else {console.log("odd & small");}
// }
// checkNumber(12);
// checkNumber(7);
// checkNumber(15);
// checkNumber(4);

// // You have 3 products:
// let products = [
//   {name: "Laptop", price: 1200, stock: 5},
//   {name: "Phone", price: 800, stock: 0},
//   {name: "Tablet", price: 400, stock: 8}
// ];


// Go over this exercise!!

// Write a function checkInventory(products) that prints 
// for each product: "Laptop costs 1200. Available: yes" 
// if stock >0, else "Available: no"

// Function to check inventory of products
function checkInventory(products) {
  
  // Loop through each product in the array
  for(let i = 0; i < products.length; i++){
    
    // Check if the stock of the current product is greater than 0
    // If yes, set availability to "yes", otherwise "no"
    let availability = products[i].stock > 0 ? "yes" : "no";
    
    // Print product name, price, and availability
    console.log(`${products[i].name} costs ${products[i].price}. Available: ${availability}`);
  }
}

// Array of product objects, each with name, price, and stock
let products = [
  {name: "Laptop", price: 1200, stock: 5},
  {name: "Phone", price: 800, stock: 0},
  {name: "Tablet", price: 400, stock: 8}
];

// Call the function and pass the products array
checkInventory(products);

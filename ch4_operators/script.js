// // Arithmetic Operators in JavaScript
// let a = 10;
// let b = 3;

// console.log("Addition:", a + b); // 13
// console.log("Subtraction:", a - b); // 7
// console.log("Multiplication:", a * b); // 30
// console.log("Division:", a / b); // 3.333...
// console.log("Modulus:", a % b); // 1
// console.log("Exponentiation:", a ** b); // 1000 (10^3)
// a++;
// console.log("Increment:", a); // 11
// b--;
// console.log("Decrement:", b); // 2

// var numofSisters = 5
// // numofSisters++
// // numofSisters++;
// numofSisters--
// numofSisters--;
// console.log(numofSisters);

// let a = 10;
// let b = 20;
// let c = "10";
// // Equal to (==) → checks value only
// console.log("a == b:", a == b);   // false
// console.log("a == c:", a == c);   // true (because '10' is converted to number)

// // Strict equal to (===) → checks value and type
// console.log("a === b:", a === b); // false
// console.log("a === c:", a === c); // false (number vs string)

// // Not equal to (!=) → checks value only
// console.log("a != b:", a != b);   // true
// console.log("a != c:", a != c);   // false (values are equal after conversion)

// // Strict not equal to (!==) → checks value and type
// console.log("a !== b:", a !== b); // true
// console.log("a !== c:", a !== c); // true

// // Greater than (>)
// console.log("a > b:", a > b);     // false
// console.log("b > a:", b > a);     // true

// // Less than (<)
// console.log("a < b:", a < b);     // true
// console.log("b < a:", b < a);     // false

// // Greater than or equal to (>=)
// console.log("a >= 10:", a >= 10); // true
// console.log("b >= 30:", b >= 30); // false

// // Less than or equal to (<=)
// console.log("a <= 10:", a <= 10); // true
// console.log("b <= 20:", b <= 20); // true

// let x = true;
// let y = false;

// // Logical AND (&&) → true if both are true
// console.log("x && y:", x && y); // false
// console.log("x && true:", x && true); // true
// console.log("y && false:", y && false); // false

// // Logical OR (||) → true if at least one is true
// console.log("x || y:", x || y); // true
// console.log("x || false:", x || false); // true
// console.log("y || false:", y || false); // false

// // Logical NOT (!) → reverses the value
// console.log("!x:", !x); // false
// console.log("!y:", !y); // true

// // Combining them
// console.log("(x && !y):", x && !y); // true
// console.log("(x || y) && !x:", (x || y) && !x); // false

// // With numbers (truthy/falsy values)
// console.log("Boolean(0):", Boolean(0)); // false (0 is falsy)
// console.log("Boolean(1):", Boolean(1)); // true (non-zero is truthy)
// console.log("10 && 0:", 10 && 0); // 0 (falsy stops AND)
// console.log("0 || 20:", 0 || 20);

var age = 1;
var withParent = true;
console.log(age);

// if (age > 13) {
//     console.log("watch the movie");
// } else if (age < 13 && withParent == true) {
//     console.log("Watch movie with parent");
// } 
// if (age > 13 || withParent == true) {
    // console.log("watch the movie");
// }

// var isMarried = true
// console.log(!isMarried);


let a = 10;
let b = 5;


// // Assignment (=) → assigns a value
// console.log("a =", a); // 10

// // Addition assignment (+=)
// a += b; // a = a + b
// console.log("a += b:", a); // 15

// // Subtraction assignment (-=)
// a -= b; // a = a - b
// console.log("a -= b:", a); // 10

// // Multiplication assignment (*=)
// a *= b; // a = a * b
// console.log("a *= b:", a); // 50

// // Division assignment (/=)
// a /= b; // a = a / b
// console.log("a /= b:", a); // 10

// // Modulus assignment (%=)
// a %= b; // a = a % b
// console.log("a %= b:", a); // 0 (10 % 5)

// // Exponentiation assignment (**=)
// b **= 3; // b = b ** 3
// console.log("b **= 3:", b); // 125

// // Bitwise AND assignment (&=)
// let x = 6; // (110 in binary)
// x &= 3;    // (011 in binary) → 010 = 2
// console.log("x &= 3:", x); // 2

// // Bitwise OR assignment (|=)
// let y = 4; // (100 in binary)
// y |= 1;    // (001 in binary) → 101 = 5
// console.log("y |= 1:", y); // 5

// // Bitwise XOR assignment (^=)
// let z = 5; // (101 in binary)
// z ^= 3;    // (011 in binary) → 110 = 6
// console.log("z ^= 3:", z); // 6

// // Bitwise shift assignments (<<=, >>=, >>>=)
// let num = 8;    // (1000 in binary)
// num <<= 1;      // left shift → (10000) = 16
// console.log("num <<= 1:", num); // 16

// num >>= 2;      // right shift → (100) = 4
// console.log("num >>= 2:", num); // 4

// num >>>= 1;     // unsigned right shift
// console.log("num >>>= 1:", num); // 2


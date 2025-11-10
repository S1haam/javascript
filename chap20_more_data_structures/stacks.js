// LIFO -last in, first out

// using array
const stack = [];

// Add (push) items to stack
stack.push("Book 1");
stack.push("Book 2");
stack.push("Book 3");

console.log(stack); 
// Output: ["Book 1", "Book 2", "Book 3"]

// Remove (pop) last item
const lastBook = stack.pop();
console.log("Removed:", lastBook); 
// Output: Removed: Book 3

console.log(stack); 
// Output: ["Book 1", "Book 2"]

// Peek (see top item without removing)
console.log("Top of stack:", stack[stack.length - 1]);
// Output: Top of stack: Book 2

// Check size
console.log("Stack size:", stack.length);
// Output: Stack size: 2



// try {
    let num1 = 10
    let num2 = 0
    let result = num1 / num2
    if (result === Infinity) {
        throw Error("you are not allowed to divide a number by zero")
    }
    console.log(result);
  
// } catch (e) {
//     console.log(e.message);
// //   console.log("You have an exception in your. code can you fix it please");
// } finally {
//     console.log("The code runs whether or not if there is an error")
// }

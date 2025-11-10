// Step 1: Function that returns a promise for each task
function doTask(task, time) {
  return new Promise((resolve, reject) => {
    console.log(`Starting: ${task}...`);

    setTimeout(() => {
      const success = true; // everyone succeeds in this example
      if (success) {
        resolve(`${task} is done!`);
      } else {
        reject(`${task} failed!`);
      }
    }, time);
  });
}

// Step 2: Chain the tasks
doTask("Buy ingredients", 1000) // takes 1 second
  .then(result => {
    console.log(result); // Buy ingredients done
    return doTask("Mix ingredients", 1500); // next step
  })
  .then(result => {
    console.log(result); // Mix ingredients done
    return doTask("Bake the cake", 2000); // next step
  })
  .then(result => {
    console.log(result); // Bake cake done
    console.log(" Hooray! The cake is ready!");
  })
  .catch(error => {
    console.log(error); // if anything fails
    console.log(" Oops! Something went wrong.");
  });



// // Function to ask a family member
// function askFamilyMember(member, request) {
//   return new Promise((resolve, reject) => {
//     console.log(`Asking ${member} for ${request}...`);

//     setTimeout(() => {
//       const agreed = Math.random() > 0.3; // 70% chance they say yes
//       if (agreed) {
//         resolve(`${member} said YES to giving the ${request}!`);
//       } else {
//         reject(`${member} said NO to giving the ${request}!`);
//       }
//     }, Math.floor(Math.random() * 2000) + 500); // random delay
//   });
// }

// // Chaining Promises
// askFamilyMember("Mom", "iPhone")
//   .then((result) => {
//     console.log(result); // Mom agreed
//     return askFamilyMember("Dad", "SIM card"); // ask Dad next
//   })
//   .then((result) => {
//     console.log(result); // Dad agreed
//     return askFamilyMember("Sister", "phone cover"); // ask Sister next
//   })
//   .then((result) => {
//     console.log(result); // Sister agreed
//     console.log("Hooray! The boy got everything he wanted!");
//   })
//   .catch((error) => {
//     console.log(error); // If anyone says NO
//     console.log("Oh no! Not everything went as planned.");
//   });

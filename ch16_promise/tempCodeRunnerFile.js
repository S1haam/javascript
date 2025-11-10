/ Function to ask a family member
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

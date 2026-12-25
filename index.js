// Promise: An Object that manages asynchronous operations.
//          Wrap a Promise Object around {asynchronous code}
//          "I promise to return a value"
//          PENDING -> RESOLVED OR REJECTED.
//          new Promise((resolve, reject) => {asynchronous code})

// DO THESE CHORES IN ORDER

// 1. Walk the dog
// 2. Clean the kitchen
// 3. Take out the trash

// function walkDog(callback) {
//   setTimeout(() => {
//     console.log(`you walk the 🐕`);
//     callback();
//   }, 1500);
// }
// function cleaKitchen(callback) {
//   setTimeout(() => {
//     console.log(`Clean the Kitchen 🧹`);
//     callback();
//   }, 2500);
// }
// function takeOutTrash(callback) {
//   setTimeout(() => {
//     console.log(`Take out trash ♻️`);
//     callback();
//   }, 500);
// }
//
// // Callback Hell
//
// walkDog(() => {
//   cleaKitchen(() => {
//     takeOutTrash(() => {
//       console.log("You finished all the chores!");
//     });
//   });
// });

// Promise Method:

function walkDog() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let walked = true;
      if (walked) {
        resolve(`you walk the 🐕`);
      } else {
        reject("you did not walk the 🐕");
      }
    }, 1500);
  });
}
function cleaKitchen() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let cleaned = true;
      if (cleaned) {
        resolve(`Clean the Kitchen 🧹`);
      } else {
        reject("You did not Clean the Kitchen 🧹");
      }
    }, 2500);
  });
}
function takeOutTrash() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let took = true;
      if (took) {
        resolve(`Take out trash ♻️`);
      } else {
        reject("You did not Take out trash ♻️");
      }
    }, 500);
  });
}

walkDog()
  .then((value) => {
    console.log(value);
    return cleaKitchen();
  })
  .then((value) => {
    console.log(value);
    return takeOutTrash();
  })
  .then((value) => {
    console.log(value);
    console.log("You finished all the tasks!");
  })
  .catch((value) => console.error(value));

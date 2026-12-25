// Async/Await: Async: makes a function return a Promise
//              Await: makes an async function wait for a promise
//
//              Allows you to write asynchronous code in a synchronous manner
//              Async doesn't have resolve or reject parameters
//              Everything after await is placed in an event queue.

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
      let cleaned = false;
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

// Promise Chaining Method.
//
// walkDog()
//   .then((value) => {
//     console.log(value);
//     return cleaKitchen();
//   })
//   .then((value) => {
//     console.log(value);
//     return takeOutTrash();
//   })
//   .then((value) => {
//     console.log(value);
//     console.log("You finished all the tasks!");
//   })
//   .catch((value) => console.error(value));

// Async/Await Method

async function doChores() {
  try {
    const walkDogResult = await walkDog();
    console.log(walkDogResult);

    const cleaKitchenResult = await cleaKitchen();
    console.log(cleaKitchenResult);

    const takeOutTrashResult = await takeOutTrash();
    console.log(takeOutTrashResult);

    console.log("You finished all the chores");
  } catch (err) {
    console.error(err);
  }
}

doChores();

// setTimeout(): function in javascript that allows you to schedule
//              the execution of a function after a set amount of time(milliseconds)
//              Time are approximate (varies based on the workload of the javascript runtime env.)
//
//              setTimeout(callback, delay);

function sayHello() {
  console.log("Hello after 3 sec");
}

setTimeout(sayHello, 3000);

// Example 2:

let timeoutId = setTimeout(() => {
  console.log("Hello after 3");
}, 3000);

//Example 3:
// clearTimeout(): can cancels timeout before it triggers.
clearTimeout(timeoutId);

// Example 4:
function startTimer() {
  timeoutId = setTimeout(() => console.log("chirag after 3"), 3000);
  console.log("STARTED");
}
function clearTimer() {
  clearTimeout(timeoutId);
  console.log("CLEARED");
}

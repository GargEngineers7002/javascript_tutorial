// Synchronous: Sequential(waits for an opertion to complete)
//
// Asynchronous: Allows multiple operatoions  to be performed concurrently without waiting
//               Doesn't block the execution flow and allows the program to continue.
//               (I/O operations, network requests and fetching data)
//               Handled with Callbacks, Promises, Async/Await

// func1 is Asynchronous
function func1(callback) {
  setTimeout(() => {
    console.log("Task1");
    callback();
  }, 3000);
}
function func2() {
  console.log("Task2");
  console.log("Task3");
  console.log("Task4");
  console.log("Task5");
}

console.log("Synchronous Execution");
func1(func2);

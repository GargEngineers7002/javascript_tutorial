// Error: An object created to represent a problem
//       Occurs often with user input or establishing a connection
//       Like: Network Error, Security Error, Promise Rejection
//
//       try{}: Encloses code that may throw an error
//       catch{}: Catches the error thrown in the try block
//       finally{}: Executes code after try and catch, regardless of the result
//                  ex. closing a connection, cleaning up resources, etc.

try {
  const divident = Number(window.prompt(" Enter a divident: "));
  const divisor = Number(window.prompt(" Enter a divisor: "));

  if (divisor == 0) {
    throw new Error("You can't divide by 0");
  }

  if (isNaN(divident) || isNaN(divisor)) {
    throw new Error("Values must be a number");
  }

  const result = divident / divisor;
  console.log(result);
} catch (error) {
  console.error(error);
}

console.log("You have reached the end");

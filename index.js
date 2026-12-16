// arrow function: a concise way to write function expressions in JavaScript

const hello = (name) => console.log(`Hello, ${name}`);

hello("Chirag");

// Second Example:

setTimeout(() => {
  console.log("Hello after 3");
}, 3000);

//Third Example:

const numbers = [1, 2, 3, 4, 5, 6];

const squares = numbers.map((element) => Math.pow(element, 2));
const cubes = numbers.map((element) => Math.pow(element, 3));
console.log(squares);
console.log(cubes);

const evens = numbers.filter((element) => !(element & 1));
const odds = numbers.filter((element) => element & 1);
console.log(evens);
console.log(odds);

const total = numbers.reduce((accumulator, element) => accumulator + element);
console.log(total);

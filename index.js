// destructuring: extract values from arrays or objects and assign them to variables
//                in a convenient way.
//                []: for arrays
//                {}: for objects

// Example 1:
let a = 1;
let b = 2;

console.log(a, b);
[a, b] = [b, a];
console.log(a, b);

// Example 2:
const colors = [
  "red",
  "green",
  "blue",
  "yellow",
  "orange",
  "purple",
  "pink",
  "brown",
  "black",
  "white",
];

console.log(colors);
[colors[0], colors[1], colors[4]] = [colors[4], colors[0], colors[1]];
console.log(colors);

//Example:3
const [first, second, third, ...extras] = colors;

console.log(first);
console.log(second);
console.log(third);
console.log(extras);

//Example: 4

const person1 = {
  firstName: "chirag",
  lastName: "Garg",
  age: 19,
  job: "quant",
};
const person2 = {
  firstName: "Patrick",
  lastName: "Star",
  age: 30,
};

let { firstName, lastName, age, job } = person1;

console.log(firstName);
console.log(lastName);
console.log(age);
console.log(job);

// Use parentheses because javascript mistakes rt as a code block.
({ firstName, lastName, age, job = "Unemployed" } = person2);

console.log(firstName);
console.log(lastName);
console.log(age);
console.log(job);

//Example 5:

function displayPerson({ firstName, lastName, age, job = "Unemployed" }) {
  console.log(`name: ${firstName} ${lastName}`);
  console.log(`age: ${age}`);
  console.log(`job: ${job}`);
}

displayPerson(person1);
displayPerson(person2);

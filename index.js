// .filter() method creates a new array with all elements that pass the test implemented by the provided function.

let numbers = [1, 2, 3, 4, 5, 6];
let evens = numbers.filter(isEven);
let odds = numbers.filter(isOdd);

console.log(numbers);
console.log(evens);
console.log(odds);

function isOdd(element) {
  return element & 1;
}

function isEven(element) {
  return !isOdd(element);
}

// Second Example:

const ages = [32, 33, 16, 40];
const adults = ages.filter(isAdult);
const children = ages.filter(isChild);

console.log(ages);
console.log(adults);
console.log(children);

function isAdult(element) {
  return element >= 18;
}

function isChild(element) {
  return element < 18;
}

// Third Example:

const words = [
  "spray",
  "limit",
  "elite",
  "exuberant",
  "destruction",
  "present",
];
const shortWords = words.filter(getShortWords);
const longWords = words.filter(getLongWords);

console.log(shortWords);
console.log(longWords);

function getShortWords(element) {
  return element.length < 6;
}

function getLongWords(element) {
  return element.length >= 6;
}

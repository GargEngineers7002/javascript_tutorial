// .reduce() = reduces the elements of an array
//              to a single value.

const numbers = [1, 2, 4, 10];
const total = numbers.reduce(sum);

console.log(`$${total.toFixed(2)}`);

function sum(accumulator, element) {
  return accumulator + element;
}

// Second Example:

const grades = [87, 64, 96, 92, 88, 99];
const mx = grades.reduce(maximum);
const mn = grades.reduce(minimum);

console.log(grades);
console.log(mx);
console.log(mn);

function maximum(accumulator, element) {
  return Math.max(accumulator, element);
}
function minimum(accumulator, element) {
  return Math.min(accumulator, element);
}

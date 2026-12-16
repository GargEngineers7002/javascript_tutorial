// .map() The map() method creates a new array populated with the results
// of calling a provided function on every element in the calling array.

const numbers = [1, 2, 3, 4, 5];
const squares = numbers.map(square);

console.log(numbers);
console.log(squares);

function square(element) {
  return Math.pow(element, 2);
}

// Second Example:

const students = ["John", "Jane", "Jack", "Jill"];
const studentsUpper = students.map(uppercase);
const studentsLower = students.map(lowercase);

console.log(students);
console.log(studentsUpper);
console.log(studentsLower);

function uppercase(element) {
  return element.toUpperCase();
}

function lowercase(element) {
  return element.toLowerCase();
}

//Third Example:

const dates = ["2023-01-01", "2023-02-01", "2023-03-01"];
const formattedDates = dates.map(formatDates);

console.log(dates);
console.log(formattedDates);

function formatDates(element) {
  const parts = element.split("-");
  return `${parts[0]}/${parts[1]}/${parts[2]}`;
}

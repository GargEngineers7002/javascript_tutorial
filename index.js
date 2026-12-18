// sort(): Method use to sort elements of an array in place,
//        Sorts elements as strings in lexicographical order, not alphabetical
//        lexicographical= (alphabets + numbers + symbols) as strings

let fruits = [
  "Banana",
  "Orange",
  "Apple",
  "Mango",
  "Kiwi",
  "Grapes",
  "Pineapple",
  "Papaya",
  "Watermelon",
  "Strawberry",
];

console.log("Before sorting: ", fruits);

fruits.sort();

console.log("After sorting: ", fruits);

// Example 2:

let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

numbers.sort();

console.log("lexicographical sorting:", numbers);

numbers.sort((a, b) => a - b);
console.log("Normal sorting:", numbers);

// Example 3:

const people = [
  {
    name: "John",
    age: 30,
    gpa: 3.5,
  },
  {
    name: "Jane",
    age: 25,
    gpa: 3.8,
  },
  {
    name: "Bob",
    age: 35,
    gpa: 3.2,
  },
  {
    name: "Alice",
    age: 28,
    gpa: 3.9,
  },
];

console.log("Before sorting: ", people);

// Normal usage of Sort updates the underlying object and chrome does not take a snapshot of the this big objects.
console.log(
  "Sorting on gpa:",
  people.toSorted((person1, person2) => person1.gpa - person2.gpa),
);

console.log(
  "Sorting on name:",
  people.toSorted((a, b) => a.name.localeCompare(b.name)),
);

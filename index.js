// JSON: (JavaScript Object Notation) data-interchange format
//        Used for exchanging data between a server and a web application
//        JSON files {key: value} OR [value1,value2,value3]
//
//        JSON.stringify(): to convert JS object to JS string
//        JSON.parse(): to convert JS string to JS object

const names = ["Chirag", "Spongbob", "Patrick", "Sandy", "Squidward"];

const jsonString = JSON.stringify(names);

console.log(names);
console.log(jsonString);

const person = {
  name: "Spongebob",
  age: 30,
  isEmployed: true,
  hobbies: ["Jellyfishing", "karate", "cooking"],
};

const jsonPersonString = JSON.stringify(person);

console.log(person);
console.log(jsonPersonString);

const people = [
  {
    name: "Spongebob",
    age: 30,
    isEmployed: true,
  },
  {
    name: "Patrick",
    age: 34,
    isEmployed: false,
  },
  {
    name: "Squidward",
    age: 50,
    isEmployed: true,
  },
  {
    name: "Sandy",
    age: 27,
    isEmployed: false,
  },
];

const jsonPeopleString = JSON.stringify(people);

console.log(people);
console.log(jsonPeopleString);

// JSON.parse();

const parsedNames = JSON.parse(jsonString);
const parsedPerson = JSON.parse(jsonPersonString);
const parsedPeople = JSON.parse(jsonPeopleString);

console.log(parsedNames);
console.log(parsedPerson);
console.log(parsedPeople);

// fetch() function

// What response.json() actually does under the hood
// It's a built-in shortcut for two steps:
//
// Reads the byte stream from response.body to completion and decodes it as a UTF-8 string.
//
// Calls JSON.parse() on that string to turn it into a real JavaScript object or array.

fetch("person.json")
  .then((response) => response.json())
  .then((value) => console.log(value))
  .catch((err) => console.log(err));

fetch("people.json")
  .then((response) => response.json())
  .then((value) => console.log(value))
  .catch((err) => console.log(err));

fetch("names.json")
  .then((response) => response.json())
  .then((value) => console.log(value))
  .catch((err) => console.log(err));

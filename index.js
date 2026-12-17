// objects: A collection of properties and methods that represent a specific entity or concept in programming.
// Can represent real world objects(people, products, places).
// objects = {key: value,
//            function()}

const person = {
  firstName: "Chirag",
  lastName: "Garg",
  age: 30,
  isEmployed: true,
  sayHello: () => {
    console.log("Hello, I'm Garg");
  },
};

console.log(person.firstName);
console.log(person.lastName);
console.log(person.age);
console.log(person.isEmployed);
person.sayHello();

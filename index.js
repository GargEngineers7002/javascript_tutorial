// Nested Objects: Objects inside of other Objects.

const person = {
  name: "Spongebob Squarepants",
  age: 30,
  isStudent: true,
  hobbies: ["karate", "jellyfishing", "cooking"],
  address: {
    street: "124 Conch St.",
    city: "Bikini Bottom",
    country: "Int. Waters",
  },
};

console.log(person.name);
console.log(person.age);
console.log(person.isStudent);
console.log(person.hobbies);
console.log(person.address);
console.log(person.address.city);
console.log(person.address["city"]);

// property is a string("city") not just directly city.
for (let property in person.address) {
  console.log(person.address[property]);
}

// Example 2:

class Person {
  constructor(name, age, ...address) {
    this.name = name;
    this.age = age;
    this.address = new Address(...address);
  }
}

class Address {
  constructor(street, city, country) {
    this.street = street;
    this.city = city;
    this.country = country;
  }
}

const person1 = new Person(
  "Chirag",
  19,
  "124 Conch St.",
  "Bikini Bottom",
  "Int. Waters",
);
const person2 = new Person(
  "Patrick",
  37,
  "126 Conch St.",
  "Bikini Bottom",
  "Int. Waters",
);
const person3 = new Person(
  "SquidWard",
  37,
  "128 Conch St.",
  "Bikini Bottom",
  "Int. Waters",
);

console.log(person1.address);
console.log(person2.address);
console.log(person3.address);

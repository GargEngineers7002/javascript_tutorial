// this = reference to the object where this is used
//        (The object depends on the immediate context where this is used)
//        person.name = this.name

const person = {
  firstName: "Chirag",
  lastName: "Garg",
  age: 19,
  isEmployed: true,
  sayHello: () => {
    // does not work in arrow functions
    // It references the global Window object.
    console.log(`Hello, I'm ${this.firstName}`);
  },
  sayHelloFunc: function () {
    // does work in normal functions
    console.log(`Hello, I'm ${this.firstName}`);
  },
  old: function () {
    console.log(`${person.firstName} is ${person.age} y/o`);
  },
};

person.sayHello();
person.sayHelloFunc();
person.old();

// window object
console.log(this);

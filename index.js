// getter = special method that makes a property readable
// setter = special method that makes a property writeable

class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }

  //input validation
  set width(newWidth) {
    if (newWidth > 0) {
      this._width = newWidth;
    } else {
      console.error("width must be a possitive number");
    }
  }
  set height(newHeight) {
    if (newHeight > 0) {
      this._height = newHeight;
    } else {
      console.error("height must be a possitive number");
    }
  }

  //retrieval
  get width() {
    return this._width;
  }
  get height() {
    return this._height;
  }

  // getters make new properties accessible without
  // them being a property at all.
  get area() {
    return this._width * this._height;
  }
}

const rectangle = new Rectangle(3, 4);

// It will retain the previous value
rectangle.width = -110;
rectangle.height = "pizza";

console.log(rectangle.width);
console.log(rectangle.height);

//Second Example:

class Person {
  constructor(firstName, lastName, age) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
  }

  set firstName(newFirstName) {
    if (typeof newFirstName == "string" && newFirstName.length > 0) {
      this._firstName = newFirstName;
    } else {
      console.error("first name must be non-empty string");
    }
  }
  set lastName(newLastName) {
    if (typeof newLastName == "string" && newLastName.length > 0) {
      this._lastName = newLastName;
    } else {
      console.error("last name must be non-empty string");
    }
  }
  set age(newAge) {
    if (newAge >= 0) {
      this._age = newAge;
    } else {
      console.error("age must be non-negative number");
    }
  }

  get firstName() {
    return this._firstName;
  }
  get lastName() {
    return this._lastName;
  }
  // the new property
  get fullName() {
    return this._firstName + " " + this._lastName;
  }
  get age() {
    return this._age;
  }
}

const person = new Person(420, 69, "pizza");

console.log(person.firstName);
console.log(person.lastName);
console.log(person.fullName);
console.log(person.age);

const person1 = new Person("chirag", "garg", 19);

console.log(person1.firstName);
console.log(person1.lastName);
console.log(person1.fullName);
console.log(person1.age);

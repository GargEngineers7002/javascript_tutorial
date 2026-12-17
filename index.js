// static = keyword that defines a property of a class,
// that belongs to the class rather than the object/instance of the class.
// Class owns it, not the objects.

class MathUtil {
  static PI = 3.14159;
  static getDiameter(radius) {
    return radius * 2;
  }
  static getCircumference(radius) {
    return radius * 2 * this.PI;
  }
  static getArea(radius) {
    return this.PI * radius * radius;
  }
}

console.log(MathUtil.PI);
console.log(MathUtil.getDiameter(10));
console.log(MathUtil.getCircumference(10));
console.log(MathUtil.getArea(10));

//second Example:

class User {
  static userCount = 0;
  constructor(username) {
    this.username = username;
    User.userCount++;
  }
  static getUserCount() {
    console.log(`There are ${User.userCount} users online`);
  }
}

const user1 = new User("chirag");
const user2 = new User("Patrick");
const user3 = new User("Spongebob");

console.log(user1.username);
console.log(user2.username);
console.log(user3.username);
console.log(User.userCount);
User.getUserCount();

let fruits = ["apple", "banana", "cherry", "date", "elderberry"];

console.log(fruits);

fruits.shift();
console.log(fruits);

fruits.unshift("mango");
console.log(fruits);

fruits.pop();
console.log(fruits);

fruits.push("blackberry");
console.log(fruits);

fruits.sort().reverse();

for (let fruit of fruits) {
  console.log(fruit);
}

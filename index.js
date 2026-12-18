// Arrays of Objects:

const fruits = [
  { name: "apple", color: "red", calories: 95 },
  {
    name: "banana",
    color: "yellow",
    calories: 105,
  },
  { name: "orange", color: "orange", calories: 62 },
  {
    name: "grape",
    color: "purple",
    calories: 62,
  },
  { name: "kiwi", color: "brown", calories: 42 },
  {
    name: "strawberry",
    color: "red",
    calories: 4,
  },
];

console.log(fruits[0].name);
console.log(fruits[1].color);
console.log(fruits[2].calories);

fruits.push({
  name: "watermelon",
  color: "green",
  calories: 85,
});

console.log(fruits);

fruits.pop();

console.log(fruits);

// remove certain range of elements
fruits.splice(1, 2);

// forEach()
fruits.forEach((fruit) => console.log(fruit.name));

// .map() function
const fruitNames = fruits.map((fruit) => fruit.name);
console.log(fruitNames);

// filter method
const lowCalFruits = fruits.filter((fruit) => fruit.calories < 50);
console.log(lowCalFruits);

//reduce method
const maxFruit = fruits.reduce((max, fruit) =>
  fruit.calories > max.calories ? fruit : max,
);

console.log(maxFruit);

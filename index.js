let fruits = ["apple", "banana", "cherry", "date", "elderberry"];
let vegetables = ["asparagus", "broccoli", "carrot", "daikon", "eggplant"];

// spread operator to combine 2 arrays and maek a new array with the combined elements
// spread operator just unpacks the elements
// unpacking from python

let foods = [...fruits, ...vegetables, "eggs", "milk"];

console.log(foods);

// foreach() function is used to iterate over an array and execute a provided function once for each array element.
//
// The parameters that foreach() provides to the callback function are:
// 1. currentValue: The current element being processed in the array.
// 2. index (optional): The index of the current element being processed in the array.
// 3. array (optional): The array that foreach() is being applied to.

let fruits = ["apple", "banana", "cherry"];

fruits.forEach(uppercase);
fruits.forEach(display);

fruits.forEach(lowercase);
fruits.forEach(display);

fruits.forEach(capitalize);
fruits.forEach(display);

function uppercase(element, index, array) {
  array[index] = element.toUpperCase();
}

function lowercase(element, index, array) {
  array[index] = element.toLowerCase();
}

function capitalize(element, index, array) {
  array[index] = element.charAt(0).toUpperCase() + element.slice(1);
}

function display(element) {
  console.log(element);
}

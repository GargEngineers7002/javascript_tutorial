// element selector: Method used to target and manipulate HTML elements
//                  They allow you to select one or multiple HTML elements
//                  from the DOM(Document Object Model)
//
// 1. document.getElementById() // Element or Null
// 2. document.getElementsByClassName() // HTML Collection
// 3. document.getElementsByTagName() // HTML Collection
// 4. document.querySelector() // First Element or Null
// 5. document.querySelectorAll() // NODELIST

const myHeading = document.getElementById("my_heading");
myHeading.style.backgroundColor = "yellow";
myHeading.style.textAlign = "center";

console.log(myHeading);

let fruits = document.getElementsByClassName("fruits");

console.log(fruits);

fruits[0].style.backgroundColor = "red";
fruits[1].style.backgroundColor = "orange";

for (let fruit of fruits) {
  fruit.style.backgroundColor = "blue";
}

// does not have forEach() and throws an error
// fruits.forEach();
// Instead maybe convert it to an Array first.
Array.from(fruits).forEach((fruit) => {
  fruit.style.backgroundColor = "green";
});

const h4Elements = document.getElementsByTagName("h4");
const liElements = document.getElementsByTagName("li");

console.log(h4Elements);

for (let h4Element of h4Elements) {
  h4Element.style.backgroundColor = "blue";
}
// OR
Array.from(h4Elements).forEach((h4Element) => {
  h4Element.style.backgroundColor = "blue";
});

for (let liElement of liElements) {
  liElement.style.backgroundColor = "lightgreen";
}
// OR
Array.from(liElements).forEach((liElement) => {
  liElement.style.backgroundColor = "lightgreen";
});

// Query Selector: Select the first element by class or tag

// For class: Name should begin with a "."
let element = document.querySelector(".fruits");
element.style.backgroundColor = "purple";

// For tag:
element = document.querySelector("h4");
element.style.backgroundColor = "purple";

// querySelectorAll(): Just for getting the array which works on both:
// For class:
fruits = document.querySelectorAll(".fruits");
fruits[0].style.backgroundColor = "teal";

// For tags:
let foods = document.querySelectorAll("li");
foods[0].style.backgroundColor = "teal";

// NODELIST does have a forEach() Method
foods.forEach((food) => {
  food.style.backgroundColor = "yellow";
});

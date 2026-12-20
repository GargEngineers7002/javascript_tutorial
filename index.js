// DOM Navigation: The process of navigating through the structure of an
//                 HTMl document using JavaSscript
//
// .firstElementChild
// .lastElementChild
// .nextElementSibling
// .previousElementSibling
// .parentElement
// .children

// --------------.firstElementChild--------------
let element = document.getElementById("fruits");
let lastBorn = element.firstElementChild;
lastBorn.style.backgroundColor = "yellow";

let ulElements = document.querySelectorAll("ul");

ulElements.forEach((ulElement) => {
  ulElement.firstElementChild.style.backgroundColor = "purple";
});

// -------------------.lastElementChild-------------------
element = document.getElementById("fruits");
lastBorn = element.lastElementChild;
lastBorn.style.backgroundColor = "yellow";

ulElements = document.querySelectorAll("ul");

ulElements.forEach((ulElement) => {
  ulElement.lastElementChild.style.backgroundColor = "teal";
});

// ---------------.nextElementSibling---------------.
element = document.getElementById("apple");
let nextSibling = element.nextElementSibling;
nextSibling.style.backgroundColor = "lightblue";

element = document.getElementById("fruits");
nextSibling = element.nextElementSibling;
nextSibling.style.backgroundColor = "pink";

// -------------.previousElementSibling--------------
element = document.getElementById("ice cream");
let previousSibling = element.previousElementSibling;
previousSibling.style.backgroundColor = "lightblue";

element = document.getElementById("vegetables");
previousSibling = element.previousElementSibling;
previousSibling.style.backgroundColor = "deeppink";

// -------------.parentElement----------------
element = document.getElementById("cake");
let parent = element.parentElement;
parent.style.backgroundColor = "coral";

// ---------------.children-----------------------
element = document.getElementById("desserts");
let children = element.children;
console.log(children); // HTML Collection

Array.from(children).forEach((child) => {
  child.style.backgroundColor = "cyan";
});

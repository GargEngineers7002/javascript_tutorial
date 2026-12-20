// Add and Change the HTML Elements using javascript
//
// ==========================Example 1:=================================

// Step 1: create the HTML Element
let newH1 = document.createElement("h1");
// Step 2: add attributes and properties
newH1.textContent = "hi, this is chirag";
newH1.id = "myH1";
newH1.style.color = "tomato";
newH1.style.textAlign = "center";
// Step 3: Append element to DOM
// document.body.append(newH1);
// document.body.prepend(newH1);
document.getElementById("box1").append(newH1);
// document.getElementById("box1").prepend(newH1);

// const box2 = document.getElementById("box2");
// document.body.insertBefore(newH1, box2);

// let boxes = document.querySelectorAll(".box");
// document.body.insertBefore(newH1, boxes[3]);

// Remove the HTML Element
document.getElementById("box1").removeChild(newH1);

// =================Example 2:===================

// STEP 1: Create the Elements:
const newListItem = document.createElement("li");

// STEP 2: Add attributes
newListItem.textContent = "coconut";
newListItem.id = "coconut";
newListItem.style.fontWeight = "bold";
newListItem.style.backgroundColor = "lightgreen";

// STEP 3: Append Element to DOM
// document.body.append(newListItem);
// document.body.prepend(newListItem);
// document.getElementById("fruits").append(newListItem);
// document.getElementById("fruits").prepend(newListItem);

// let orange = document.getElementById("orange");
// document.getElementById("fruits").insertBefore(newListItem, orange);

let fruits = document.querySelectorAll("#fruits li");
document.getElementById("fruits").insertBefore(newListItem, fruits[2]);

// Remove the HTML Element
document.getElementById("fruits").removeChild(newListItem);

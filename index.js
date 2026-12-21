// NodeList: Static collection of HTML elements by (id, class, elements)
//          Can be created by using querySelectorAll()
//          Similar to an array, but no (map, filter, reduce)
//          NodeList won't update to automatically reflect changes.

let btns = document.querySelectorAll(".btns");

// Add properties

btns.forEach((btn) => {
  btn.style.backgroundColor = "lightgreen";
  btn.textContent += "😄";
});

// click event listener
btns.forEach((btn) => {
  btn.addEventListener("click", (event) => {
    event.target.style.backgroundColor = "tomato";
  });
});

// mouse over + out event listener
btns.forEach((btn) => {
  btn.addEventListener("mouseover", (event) => {
    event.target.style.backgroundColor = "lightblue";
  });
});
btns.forEach((btn) => {
  btn.addEventListener("mouseout", (event) => {
    event.target.style.backgroundColor = "lightgreen";
  });
});

//Add an element

const newbtn = document.createElement("button"); //STEP 1
newbtn.textContent = "Button 5"; //STEP 2
newbtn.classList = "btns";
document.body.appendChild(newbtn); //STEP 3

// NodeList is a static collection, hence does not update on its own.
btns = document.querySelectorAll(".btns");

// Remove an element
btns.forEach((btn) => {
  btn.addEventListener("click", (event) => {
    event.target.remove();
    // update the NodeList
    btns = document.querySelectorAll(".btns");
    console.log(btns);
  });
});

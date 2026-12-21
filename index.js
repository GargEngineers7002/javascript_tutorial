// classList: Element property in JavaScript used to interact
//            with an element's list of classes(css classes)
//            Allows you to make reusable classes for any elements
//            accross your webpage.

// add()
// remove()
// toggle(Remove if present and Add if not)
// replace(oldClass, newClass)
// contains()

const myH1 = document.getElementById("myH1");
const btn = document.getElementById("btn");

btn.classList.add("enabled");
btn.classList.remove("enabled");

// btn.addEventListener("mouseover", (event) => {
//   event.target.classList.add("hover");
// });
// btn.addEventListener("mouseout", (event) => {
//   event.target.classList.remove("hover");
// });
//
// OR
//
btn.addEventListener("mouseover", (event) => {
  event.target.classList.toggle("hover");
});
btn.addEventListener("mouseout", (event) => {
  event.target.classList.toggle("hover");
});

myH1.classList.add("enabled");
btn.classList.add("enabled");

myH1.addEventListener("click", (event) => {
  if (event.target.classList.contains("disabled")) {
    event.target.textContent += "🤬";
  } else {
    event.target.classList.replace("enabled", "disabled");
  }
});
btn.addEventListener("click", (event) => {
  if (event.target.classList.contains("disabled")) {
    event.target.textContent += "🤬";
  } else {
    event.target.classList.replace("enabled", "disabled");
  }
});

// Example 2:
let btns = document.querySelectorAll(".btns");

btns.forEach((btnc) => {
  btnc.classList.add("enabled");
});

btns.forEach((btnc) => {
  btnc.addEventListener("mouseover", (event) => {
    event.target.classList.toggle("hover");
  });
});
btns.forEach((btnc) => {
  btnc.addEventListener("mouseout", (event) => {
    event.target.classList.toggle("hover");
  });
});

btns.forEach((btnc) => {
  btnc.addEventListener("click", (event) => {
    if (event.target.classList.contains("disabled")) {
      event.target.textContent += "🤬";
    } else {
      event.target.classList.replace("enabled", "disabled");
    }
  });
});

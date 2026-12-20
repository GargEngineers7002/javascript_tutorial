// eventListener: Listens for specific events to create interacive web pages
//                events: clicks, mouseover, mouseout.
//                .addEventListener(event, callback);

const box = document.getElementById("myBox");
const btn = document.getElementById("myButton");

box.addEventListener("click", (event) => {
  event.target.style.backgroundColor = "tomato";
  event.target.textContent = "OUCH! 🤕";
});

box.addEventListener("mouseover", (event) => {
  event.target.style.backgroundColor = "yellow";
  event.target.textContent = "Don't do it 😲";
});

box.addEventListener("mouseout", (event) => {
  event.target.style.backgroundColor = "lightgreen";
  event.target.textContent = "Click Me 😄";
});

btn.addEventListener("click", (event) => {
  box.style.backgroundColor = "tomato";
  box.textContent = "OUCH! 🤕";
});

btn.addEventListener("mouseover", (event) => {
  box.style.backgroundColor = "yellow";
  box.textContent = "Don't do it 😲";
});

btn.addEventListener("mouseout", (event) => {
  box.style.backgroundColor = "lightgreen";
  box.textContent = "Click Me 😄";
});

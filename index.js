// eventListener: Listens for specific events to create interacive web pages
//                events: keydown, keyup
//                document.addEventListener(event, callback);

const box = document.getElementById("myBox");
const moveamout = 10;
let x = 0;
let y = 0;
const pressedKeys = new Set();

document.addEventListener("keydown", (event) => {
  if (event.key.startsWith("Arrow")) {
    event.preventDefault();
    if (pressedKeys.size === 0) {
      box.textContent = "😲";
      box.style.backgroundColor = "tomato";
    }
    pressedKeys.add(event.key);

    switch (event.key) {
      case "ArrowUp":
        y -= moveamout;
        break;
      case "ArrowDown":
        y += moveamout;
        break;
      case "ArrowRight":
        x += moveamout;
        break;
      case "ArrowLeft":
        x -= moveamout;
        break;
    }
    box.style.top = `${y}px`;
    box.style.left = `${x}px`;
  }
});

document.addEventListener("keyup", (event) => {
  if (event.key.startsWith("Arrow")) {
    pressedKeys.delete(event.key);

    if (pressedKeys.size === 0) {
      box.textContent = "😄";
      box.style.backgroundColor = "lightblue";
    }
  }
});

const i = document.getElementById("in");
const btn = document.getElementById("btn");
const ot = document.getElementById("text");
const oi = document.getElementById("images");

btn.onclick = function () {
  let x = i.value;
  let values = [];
  let images = [];

  for (let j = 0; j < x; ++j) {
    let random = Math.floor(Math.random() * 6) + 1;
    values.push(random);
    images.push(`<img src="dice_images/${random}.png" alt="Dice: ${random}">`);
  }

  ot.textContent = `dice: ${values.join(", ")}`;
  oi.innerHTML = images.join("");
};

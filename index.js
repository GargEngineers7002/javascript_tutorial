const x = document.getElementById("num");
const btn = document.getElementById("rol");

btn.onclick = function () {
  x.textContent = Math.floor(Math.random() * 6) + 1;
};

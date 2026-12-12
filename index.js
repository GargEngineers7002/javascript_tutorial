const PI = 3.14;
let radius, circumference;

document.getElementById("mySubmit").onclick = function () {
  radius = Number(document.getElementById("my Text").value);
  circumference = 2 * PI * radius;
  document.getElementById("myh3").textContent = circumference;
};

let input = window.prompt(`enter radius: like pi:${PI}`);
document.getElementById("myh3").textContent = Number(input) * PI * 2;

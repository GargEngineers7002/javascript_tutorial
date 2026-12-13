const dcbtn = document.getElementById("dec");
const resbtn = document.getElementById("res");
const icbtn = document.getElementById("inc");
const label = document.getElementById("num");

icbtn.onclick = function () {
  label.textContent++;
};
dcbtn.onclick = function () {
  label.textContent--;
};
resbtn.onclick = function () {
  label.textContent = 0;
};

const x = document.getElementById("check");
const y = document.getElementById("rad");
const label = document.getElementById("checkboxBtn");
const label1 = document.getElementById("radioBtn");
const btn = document.getElementById("rol");

btn.onclick = function () {
  if (x.checked) {
    label.textContent = `checked checkbox`;
  } else {
    label.textContent = `unchecked checkbox`;
  }
  if (y.checked) {
    label1.textContent = `checked radio`;
  } else {
    label1.textContent = `unchecked radio`;
  }
};

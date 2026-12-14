const i = document.getElementById("in");
const o = document.getElementById("out");
const b = document.getElementById("btn");

b.onclick = function () {
  let marks = i.value,
    letterGrade;

  switch (true) {
    case marks >= 90:
      letterGrade = `A`;
      break;
    case marks >= 70:
      letterGrade = `B`;
      break;
    case marks >= 50:
      letterGrade = `C`;
      break;
    default:
      letterGrade = `F`;
      break;
  }
  o.textContent = letterGrade;
};

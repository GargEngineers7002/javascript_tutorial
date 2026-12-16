// callback functions = just functions that are passed as an argument to another function and then called inside that function

sum(displayPage, 1, 2);

function sum(callback, x, y) {
  let result = x + y;
  callback(result);
}

function displayPage(result) {
  document.getElementById("text").textContent = result;
}

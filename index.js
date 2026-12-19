// Calculator Program

const display = document.getElementById("display");
function appendToDisplay(input) {
  display.value += input;
}

function clearDisplay() {
  display.value = "";
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch (error) {
    console.error(error);
    display.value = "Error";
  }
}

// Better than eval, just not using right now.
// Also, it could not handle multiple operations(2 + 3 * 4).
//
// function calculate() {
//   const { op1, op2, opn } = parse(display.value);
//   let result;
//   switch (opn) {
//     case "/":
//       result = op1 / op2;
//       break;
//     case "+":
//       result = op1 + op2;
//       break;
//     case "-":
//       result = op1 - op2;
//       break;
//     case "*":
//       result = op1 * op2;
//       break;
//   }
//   display.value = result;
// }
//
// function parse(input) {
//   let op1 = "";
//   let op2 = "";
//   let opn = "";
//   let second = false;
//   for (let i = 0; i < input.length; ++i) {
//     if (
//       input[i] == "/" ||
//       input[i] == "*" ||
//       input[i] == "-" ||
//       input[i] == "+"
//     ) {
//       opn += input[i];
//       second = true;
//     } else {
//       if (second) {
//         op2 += input[i];
//       } else {
//         op1 += input[i];
//       }
//     }
//   }
//   op1 = Number(op1);
//   op2 = Number(op2);
//   return { op1, op2, opn };
// }

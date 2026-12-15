const food1 = "pizza";
const food2 = "ramen";
const food3 = "burger";
const food4 = "sushi";

// ...rest operator can be used to bunder arguments inside a function and accept any number of arguments
// Opposite of unpacking ( spread operator).
// it makes a list out of them

function openFridge(...foods) {
  console.log(...foods); // spread operator here.
  console.log(foods);
}

openFridge(food1, food2, food3, food4);

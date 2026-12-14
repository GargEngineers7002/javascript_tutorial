const min = 1;
const max = 100;
const answer = Math.floor(Math.random() * (max - min + 1)) + 1;
console.log(answer);

let attempts = 0,
  guess,
  running = true;

while (running) {
  guess = Number(window.prompt(`Enter number between ${min} - ${max}`));

  if (isNaN(guess)) {
    window.alert("Enter a valid number");
  } else if (guess < min || guess > max) {
    window.alert("Enter a valid number within the range");
  } else {
    attempts++;
    if (guess > answer) {
      window.alert("Too high");
    } else if (guess < answer) {
      window.alert("Too low");
    } else {
      running = false;
      window.alert(`you got it in ${attempts} attempts`);
    }
  }
}

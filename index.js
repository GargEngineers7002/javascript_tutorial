// closure: A function defined inside another function,
//          the inner function has access to the variables
//          and scope of the outer function.
//          Allow for private variables and state maintenance

function outer() {
  let message = "Hello";
  function inner() {
    console.log(message);
  }
  inner();
}
outer();

// Example 2:

function createCounter() {
  let count = 0;
  function increment() {
    count++;
    console.log("Count increased to:", count);
  }
  function getCount() {
    return count;
  }
  return { increment, getCount };
}

const counter = createCounter();

counter.increment();
counter.increment();
counter.increment();

console.log(`the current count is ${counter.getCount()}`);

// Example 3:

function createGame() {
  let score = 0;

  function increaseScore(points) {
    score += points;
    console.log(`+${points}pts`);
  }
  function decreaseScore(points) {
    score -= points;
    console.log(`-${points}pts`);
  }
  function getScore() {
    return score;
  }
  return { increaseScore, decreaseScore, getScore };
}

const game = createGame();
game.increaseScore(5);
game.increaseScore(7);
game.decreaseScore(5);
console.log("the final score is:", game.getScore());

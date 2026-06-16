const myGuess = document.getElementById("myGuess");
const result = document.getElementById("result");
const mySubmit = document.getElementById("mySubmit");

let guess;
let randNum;

mySubmit.onclick = function () {
  guess = Number(myGuess.value);
  randNum = Math.floor(Math.random() * 10) + 1;

  if (guess === randNum) {
    result.textContent = `Correct Guess 🎉`
  } else {
    result.textContent = `Wrong Guess ❌. The number was ${randNum}`
  }
};
const minNum = 1;
const maxNum = 100;
const maxAttempts = 5;

const answer =
  Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;

let attempts = 0;
let guessedCorrectly = false;

while (attempts < maxAttempts && !guessedCorrectly) {

  let guess = window.prompt(
    `Guess a number between ${minNum} and ${maxNum}`
  );

  guess = Number(guess);

  // Input validation
  if (isNaN(guess)) {
    window.alert("Please enter a valid number!");
    continue;
  }

  if (guess < minNum || guess > maxNum) {
    window.alert(
      `Please enter a number between ${minNum} and ${maxNum}`
    );
    continue;
  }

  attempts++;

  if (guess < answer) {
    window.alert(
      `Too Low! Attempts Left: ${maxAttempts - attempts}`
    );
  }
  else if (guess > answer) {
    window.alert(
      `Too High! Attempts Left: ${maxAttempts - attempts}`
    );
  }
  else {
    guessedCorrectly = true;

    window.alert(
      `🎉 Correct!\nThe answer was ${answer}\nYou guessed it in ${attempts} attempt(s).`
    );
  }
}

// Losing condition
if (!guessedCorrectly) {
  window.alert(
    `💀 Game Over!\nYou used all ${maxAttempts} attempts.\nThe correct answer was ${answer}`
  );
}
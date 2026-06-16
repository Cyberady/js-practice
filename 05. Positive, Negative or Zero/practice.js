const myText = document.getElementById("myText");
const mySubmit = document.getElementById("mySubmit");
const inputBox = document.getElementById("inputBox");
const outputBox = document.getElementById("outputBox");

let input;

mySubmit.onclick = function () {
  input = myText.value;

  if (input < 0) {
    inputBox.textContent = `Input: ${input}`;
    outputBox.textContent = `Output: Negative`;
    console.log();
  } else if (input > 0) {
    inputBox.textContent = `Input: ${input}`;
    outputBox.textContent = `Output: Positive`;
  } else {
    inputBox.textContent = `Input: ${input}`;
    outputBox.textContent = `Output: Zero`;
  }
};

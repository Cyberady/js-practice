const myNumber = document.getElementById("myNumber");
const mySubmit = document.getElementById("mySubmit");
const input = document.getElementById("input");
const output = document.getElementById("output");

let num;

mySubmit.onclick = function () {
  num = myNumber.value;
  if (num % 2 === 0) {
    input.textContent = `Input: ${num}`;
    output.textContent = `Output: Even`;
  } else if (num % 2 === 1) {
    input.textContent = `Input: ${num}`;
    output.textContent = `Output: Odd`;
  }
};

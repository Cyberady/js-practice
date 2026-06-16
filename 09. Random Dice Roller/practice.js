const roll = document.getElementById("roll");
const result = document.getElementById("result");
const min = 1;
const max = 6;

let num;

roll.onclick = function () {
  num = Math.floor(Math.random() * max) + min;
  result.textContent = num;
};

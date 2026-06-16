const tryLuck = document.getElementById("tryLuck");
const result = document.getElementById("result");

let luckynum;

tryLuck.onclick = function () {
  luckynum = Math.floor(Math.random() * 100) + 1;

  if (luckynum <= 30) {
    result.textContent = `Unlucky`;
  } else if (luckynum > 30 && luckynum <= 70) {
    result.textContent = `Normal`;
  } else {
    result.textContent = `Lucky`; 
  }
};

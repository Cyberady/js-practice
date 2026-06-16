const myToss = document.getElementById("myToss");
const result = document.getElementById("result");

let toss;

myToss.onclick = function () {
  toss = Math.floor(Math.random() * 2);

  if (toss == 0) {
    result.textContent = `Heads`;
  } else {
    result.textContent = `Tails`;
  }
};

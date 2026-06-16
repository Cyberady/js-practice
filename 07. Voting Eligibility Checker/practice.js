const myAge = document.getElementById("myAge");
const mySubmit = document.getElementById("mySubmit");
const result = document.getElementById("result");

let age;

mySubmit.onclick = function () {
  age = myAge.value;

  if (age >= 18) {
    result.textContent = `You are Eligible for Voting`
  } else {
    result.textContent = `You are Not Eligible for Voting`
  }
};

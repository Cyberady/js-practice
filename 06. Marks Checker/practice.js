const myMarks = document.getElementById("myMarks");
const mySubmit = document.getElementById("mySubmit");
const inputMarks = document.getElementById("inputMarks");
const outputResult = document.getElementById("outputResult");

let marks;

mySubmit.onclick = function () {

  marks = myMarks.value;

  if (marks >= 90 && marks <= 100) {
    inputMarks.textContent = `Marks: ${marks}`
    outputResult.textContent = `Result: A+`
  } else if (marks >= 80 && marks <= 89) {
    inputMarks.textContent = `Marks: ${marks}`
    outputResult.textContent = `Result: B`
  } else if (marks >= 70 && marks <= 79) {
    inputMarks.textContent = `Marks: ${marks}`
    outputResult.textContent = `Result: C`
  } else {
    inputMarks.textContent = `Marks: ${marks}`
    outputResult.textContent = `Result: Fail`
  }
};

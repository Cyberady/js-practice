const myName = document.getElementById("myName");
const myMaths = document.getElementById("myMaths");
const myScience = document.getElementById("myScience");
const myEnglish = document.getElementById("myEnglish");
const submit = document.getElementById("submit");
const resultName = document.getElementById("resultName");
const resultAvg = document.getElementById("resultAvg");
const resultGrade = document.getElementById("resultGrade");

let name;
let math;
let sci;
let eng;
let avg;

submit.onclick = function () {
  name = myName.value;
  math = Number(myMaths.value);
  sci = Number(myScience.value);
  eng = Number(myEnglish.value);

  let studname = (resultName.textContent = `Name: ${name}`);

  avg = Number(((math + sci + eng) / 3).toFixed(2));

  if (avg >= 90) {
    studname;
    resultAvg.textContent = `Average: ${avg}`;
    resultGrade.textContent = `Grade: A`;
  } else if (avg > 80) {
    studname;
    resultAvg.textContent = `Average: ${avg}`;
    resultGrade.textContent = `Grade: B`;
  } else if (avg > 70) {
    studname;
    resultAvg.textContent = `Average: ${avg}`;
    resultGrade.textContent = `Grade: C`;
  } else if (avg > 60) {
    studname;
    resultAvg.textContent = `Average: ${avg}`;
    resultGrade.textContent = `Grade: D`;
  } else {
    studname;
    resultAvg.textContent = `Average: ${avg}`;
    resultGrade.textContent = `Grade: Fail`;
  } 
};

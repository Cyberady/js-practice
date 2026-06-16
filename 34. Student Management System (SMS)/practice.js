// Student Management System

function calculateAverage(maths, science, english) {
  return (maths + science + english) / 3;
}

function getGrade(avg) {
  switch (true) {
    case avg >= 90:
      return "A";
    case avg >= 80:
      return "B";
    case avg >= 70:
      return "C";
    case avg >= 60:
      return "D";
    default:
      return "F";
  }
}

function getResult(avg) {
  return avg >= 40 ? "PASS" : "FAIL";
}

let studentName = window.prompt("Enter Student Name");
studentName =
  studentName.trim().charAt(0).toUpperCase() +
  studentName.trim().slice(1).toLowerCase();

let maths = Number(window.prompt("Enter Maths Marks"));
let science = Number(window.prompt("Enter Science Marks"));
let english = Number(window.prompt("Enter English Marks"));

let average = calculateAverage(maths, science, english);
let grade = getGrade(average);
let result = getResult(average);

console.log("===== STUDENT REPORT =====");
console.log(`Name    : ${studentName}`);
console.log(`Maths   : ${maths}`);
console.log(`Science : ${science}`);
console.log(`English : ${english}`);
console.log(`Average : ${average.toFixed(2)}`);
console.log(`Grade   : ${grade}`);
console.log(`Result  : ${result}`);
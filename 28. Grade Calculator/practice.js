function getGrade(score) {
  if (isNaN(score) || score < 0 || score > 100) {
    return "Invalid Score";
  }

  switch (true) {
    case score >= 90:
      return "A";
    case score >= 80:
      return "B";
    case score >= 70:
      return "C";
    case score >= 60:
      return "D";
    default:
      return "F";
  }
}
console.log(getGrade(95)); // A
console.log(getGrade(82)); // B
console.log(getGrade(74)); // C
console.log(getGrade(61)); // D
console.log(getGrade(40)); // F
console.log(getGrade(150)); // Invalid Score
console.log(getGrade(-10)); // Invalid Score

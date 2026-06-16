function dayName(day) {

  day = Number(day)

  switch (day) {
    case 1:
      return "Monday";
    case 2:
      return "Tuesday";
    case 3:
      return "Wednesday";
    case 4:
      return "Thursday";
    case 5:
      return "Friday";
    case 6:
      return "Saturday";
    case 7:
      return "Sunday";
    default:
      return `${day} is not a day!!`;
  }
}
console.log(dayName("1"));
console.log(dayName(1));
console.log(dayName(4));
console.log(dayName(7));
console.log(dayName(10));
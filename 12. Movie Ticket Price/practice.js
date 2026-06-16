const myAge = document.getElementById("myAge");
const mySubmit = document.getElementById("mySubmit");
const ticketResult = document.getElementById("ticketResult");

let age;

mySubmit.onclick = function () {
  age = myAge.value;

  if (age < 12) {
    ticketResult.textContent = `Ticket Price = ₹100`;
  } else if (age >= 12 && age <= 59) {
    ticketResult.textContent = `Ticket Price = ₹200`;
  } else {
    ticketResult.textContent = `Ticket Price = ₹150`;
  }
};

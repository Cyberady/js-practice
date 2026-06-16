let correctUsername = "admin";
let correctPassword = "1234";

let isLoggedIn = false;

while (!isLoggedIn) {
  let username = window.prompt("Enter Username:");
  let password = window.prompt("Enter Password:");

  if (username === correctUsername && password === correctPassword) {
    console.log("Login Successful!");
    isLoggedIn = true;
  } else {
    console.log("Invalid Credentials! Try Again.");
  }
}
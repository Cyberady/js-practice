let balance = 10000;
let running = true;

function checkBalance() {
  console.log(`Your balance is ₹${balance}`);
}

function deposit(amount) {
  if (amount > 0) {
    balance += amount;
    console.log(`Successfully deposited ₹${amount}`);
  } else {
    console.log("Invalid deposit amount");
  }
}

function withdraw(amount) {
  if (amount <= 0) {
    console.log("Invalid withdrawal amount");
  } else if (amount > balance) {
    console.log("Insufficient funds");
  } else {
    balance -= amount;
    console.log(`Successfully withdrew ₹${amount}`);
  }
}

while (running) {
  let choice = Number(window.prompt(
    `===== ATM =====
1. Check Balance
2. Deposit
3. Withdraw
4. Exit

Enter your choice:`,
  ));

  switch (choice) {
    case 1:
      checkBalance();
      break;
    case 2:
      let depositAmount = Number(window.prompt("Enter amount to deposit:"));
      deposit(depositAmount);
      break;
    case 3:
      let withdrawAmount = Number(window.prompt("Enter amount to withdraw:"));
      withdraw(withdrawAmount);
      break;
    case 4:
      console.log("Thank you for using our ATM!");
      running = false;
      break;

    default:
      console.log("Invalid choice. Please try again.");
  }
}

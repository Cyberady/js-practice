const balance = document.getElementById("balance");
const balanceSubmit = document.getElementById("balanceSubmit");

const withdraw = document.getElementById("withdraw");
const withdrawSubmit = document.getElementById("withdrawSubmit");

const resultBalance = document.getElementById("resultBalance");
const resultWithdraw = document.getElementById("resultWithdraw");
const remaining = document.getElementById("remaining");

let bal = 0;

balanceSubmit.onclick = function () {
  bal = Number(balance.value);

  resultBalance.textContent = `Balance: ₹${bal}`;
};

withdrawSubmit.onclick = function () {
  let wit = Number(withdraw.value);

  if (wit <= bal) {
    bal -= wit;

    resultWithdraw.textContent = `Withdraw: ₹${wit}`;
    remaining.textContent = `Remaining Balance: ₹${bal}`;
    resultBalance.textContent = `Balance: ₹${bal}`;
  } else {
    remaining.textContent = `Insufficient Balance`;
  }
};
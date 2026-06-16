function discount(amount) {
  let discountPercent =
    amount >= 1000 ? 20 :
    amount >= 500 ? 10 :
    0;

  return amount - (amount * discountPercent / 100);
}

console.log(discount(1200)); // 960
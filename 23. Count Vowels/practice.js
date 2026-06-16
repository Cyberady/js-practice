function countVowels(text) {
  let count = 0;
  let lower = text.toLowerCase();

  for (let i = 0; i < lower.length; i++) {
    let char = lower[i];

    if (
      char === "a" ||
      char === "e" ||
      char === "i" ||
      char === "o" ||
      char === "u"
    ) {
      count++;
    }
  }
  return count;
}

console.log(countVowels("Aditya"));

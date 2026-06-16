const takeWeight = document.getElementById("takeWeight")
const takeHeight = document.getElementById("takeHeight")
const submit = document.getElementById("submit")
const result = document.getElementById("result")

let weg
let het
let bmi

submit.onclick = function() {
  weg = Number(takeWeight.value)
  het = Number(takeHeight.value)

  bmi = weg / (het * het)
  bmi = bmi.toFixed(2)

  if(bmi < 18.5)  {
    result.textContent = `Your BMI is ${bmi} & Category: Underweight`
  } else if(bmi >= 18.5 && bmi <= 24.9) {
    result.textContent = `Your BMI is ${bmi} & Category: Normal`
  } else if(bmi >= 25 && bmi <= 29.9) {
    result.textContent = `Your BMI is ${bmi} & Category: Overweight`
  } else {
    result.textContent = `Your BMI is ${bmi} & Category: Obese`
  }

}
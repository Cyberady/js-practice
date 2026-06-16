const myTemp = document.getElementById("myTemp");
const mySubmit = document.getElementById("mySubmit");
const result = document.getElementById("result");

let temp;

mySubmit.onclick = function () {
  temp = myTemp.value;

  if (temp > 35) {
    result.textContent = `Hot 🥵🔥`
  } else if(temp >= 20 && temp <= 35) {
    result.textContent = `Normal 😉`
  } else if(temp < 20){
    result.textContent = `Cold 🥶❄️`
  }
};

const myNumber = document.getElementById("myNumber")
const myArea = document.getElementById("myArea")
const mySubmit = document.getElementById("mySubmit")

let radius

mySubmit.onclick = function() {
    radius = myNumber.value

    myArea.textContent = `Area: ${ Math.PI * (radius * radius)}`
}


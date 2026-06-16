const myH1 = document.getElementById("myH1")
const mySubmit = document.getElementById("mySubmit")
const myInput = document.getElementById("myInput")
let username

mySubmit.onclick = function() {
    username = myInput.value
    myH1.textContent = `Hello, ${username}`
}
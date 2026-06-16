const myText = document.getElementById("myText")
const mySubmit = document.getElementById("mySubmit")
const input = document.getElementById("input")
const output = document.getElementById("output")
let num

mySubmit.onclick = function() {
    num = myText.value
    num = Number(num)
    input.textContent = `Input: ${num}`
    output.textContent = `Output: ${num * num}`
}
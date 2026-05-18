function getValue() {
    let number1 = parseFloat(document.getElementById("num1").value)
    let number2 = parseFloat(document.getElementById("num2").value)
    return { number1, number2 }
}

function add(){
    let {number1,number2} = getValue();
    document.getElementById("result").innerText = (number1 + number2)
}
function subtract(){
    let {number1,number2} = getValue();
    document.getElementById("result").innerText = (number1 - number2)
}
function multiply(){
    let {number1,number2} = getValue();
    document.getElementById("result").innerText = (number1 * number2)
}
function divide(){
    let {number1,number2} = getValue();
    document.getElementById("result").innerText = (number1 / number2)
}
function square(){
    let number1 = parseFloat(document.getElementById("num1").value)
    document.getElementById("result").innerText = (number1 * number1)
}
function cube(){
    let number1 = parseFloat(document.getElementById("num1").value)
    document.getElementById("result").innerText = (number1 * number1 * number1)
}
function clearFields(){
        document.getElementById("num1").value = ("")
        document.getElementById("num2").value = ("")
        document.getElementById("result").innerText = ("")

}
// read the value from an input box
function getNumber(id) {
    return parseFloat(document.getElementById(id).value);
}

// show text in the result area
function showResult(value) {
    document.getElementById("result").innerText = "Result: " + value;
}

// used by add, subtract, multiply and divide
function calculate(operator) {
    let a = getNumber("num1");
    let b = getNumber("num2");

    if (isNaN(a) || isNaN(b)) {
        showResult("Please enter both numbers");
        return;
    }

    if (operator === "+") {
        showResult(a + b);
    } else if (operator === "-") {
        showResult(a - b);
    } else if (operator === "*") {
        showResult(a * b);
    } else if (b === 0) {
        showResult("Cannot divide by zero");
    } else {
        showResult(a / b);
    }
}

function add() {
    calculate("+");
}

function subtract() {
    calculate("-");
}

function multiply() {
    calculate("*");
}

function divide() {
    calculate("/");
}

function square() {
    let a = getNumber("num1");

    if (isNaN(a)) {
        showResult("Please enter the first number");
        return;
    }

    showResult(a * a);
}

function cube() {
    let a = getNumber("num1");

    if (isNaN(a)) {
        showResult("Please enter the first number");
        return;
    }

    showResult(a * a * a);
}

function clearAll() {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    showResult("");
}

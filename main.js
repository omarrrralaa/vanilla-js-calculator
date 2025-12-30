let expression = "";
let result = "null";
let isResultShown = false;
let screen = document.getElementById("screen");
let finalResult = document.getElementById("finalResult");
let clear = document.getElementById("clear");
let backspace = document.getElementById("backspace");

function append(value) {
    if (isResultShown) {
        if (!isNaN(value)) {
        expression = value;
        screen.innerText = expression;
        finalResult.innerText = "";
        isResultShown = false;
        return;
    }

    expression = result;
        expression = result;
        finalResult.innerText = "";
        isResultShown = false;
    }

    expression += value ;
    screen.innerText = expression;
}

function calculate() {
    try {
        result = eval(expression);
        finalResult.innerText = result;
        isResultShown = true ;
    } catch {
        finalResult.innerText = "Error";
    }
}
function clearScreen() {
    expression = "";
    result = "null";
    screen.textContent = "";
    finalResult.textContent = "";
    isResultShown = false;
};

function deleteLastValue() {
if (isResultShown) {
    finalResult.innerText = "";
    isResultShown = false;
}
    expression = expression.slice(0,-1);
    screen.innerText = expression;
};

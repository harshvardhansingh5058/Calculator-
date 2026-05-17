const previousOper = document.querySelector(".previous-operand");
const currentOper = document.querySelector(".current-operand");

const buttons = document.querySelectorAll(".key");

const operators = ["+", "-", "*", "/"];

let currentOperand = "";
let previousOperand = "";
let operation = "";

buttons.forEach((button) => {

    button.addEventListener("click", () => {

        const value = button.innerText;

        // CLEAR
        if (value === "C") {
            currentOperand = "";
            previousOperand = "";
            operation = "";
            previousOper.innerText = "";
            currentOper.innerText = "0";
            return;
        }
        // Backspace
        if (value === "⌫") {
            currentOperand = currentOperand.slice(0, -1);
            if (currentOperand === "") {
                currentOper.innerText = "0";
            }
            else {
                currentOper.innerText = currentOperand;
            }
            return;
        }
        // Equal
        if (value === "=") {
            let result;
            if (operation === "+") {
                result = Number(previousOperand) + Number(currentOperand);
            }
            else if (operation === "-") {
                result = Number(previousOperand) - Number(currentOperand);
            }
            else if (operation === "*") {
                result = Number(previousOperand) * Number(currentOperand);
            }
            else if (operation === "/") {
                result = Number(previousOperand) / Number(currentOperand);
            }
            
            currentOperand = result;
            currentOper.innerText = result;
            previousOper.innerText = "";
            return;
        }

        // OPERATOR
        if (operators.includes(value)) {
            operation = value;
            previousOperand = currentOperand;
            previousOper.innerText = `${previousOperand} ${operation}`;
            currentOperand = "";
            return;
        }

        // NUMBER
        currentOperand += value;
        currentOper.innerText = currentOperand;
    });

});
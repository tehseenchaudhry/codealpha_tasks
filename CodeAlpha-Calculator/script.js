let resultDisplay = document.getElementById("resultDisplay");

let currentInput = "";


function append(value) {
  currentInput += value;
  resultDisplay.innerText = currentInput;
}


function clearDisplay() {
  currentInput = "";
  resultDisplay.innerText = "0";
}


function deleteLast() {
  currentInput = currentInput.slice(0, -1);
  resultDisplay.innerText = currentInput || "0";
}


document.getElementById("percentBtn").onclick = () => {
  currentInput = (parseFloat(currentInput) / 100).toString();
  resultDisplay.innerText = currentInput;
};


function calculate() {
  try {
    currentInput = eval(currentInput).toString();
    resultDisplay.innerText = currentInput;
  } catch {
    resultDisplay.innerText = "Error";
    currentInput = "";
  }
}


document.getElementById("btn0").onclick = () => append("0");
document.getElementById("btn1").onclick = () => append("1");
document.getElementById("btn2").onclick = () => append("2");
document.getElementById("btn3").onclick = () => append("3");
document.getElementById("btn4").onclick = () => append("4");
document.getElementById("btn5").onclick = () => append("5");
document.getElementById("btn6").onclick = () => append("6");
document.getElementById("btn7").onclick = () => append("7");
document.getElementById("btn8").onclick = () => append("8");
document.getElementById("btn9").onclick = () => append("9");

document.getElementById("addBtn").onclick = () => append("+");
document.getElementById("subtractBtn").onclick = () => append("-");
document.getElementById("multiplyBtn").onclick = () => append("*");
document.getElementById("divideBtn").onclick = () => append("/");
document.getElementById("decimalBtn").onclick = () => append(".");

document.getElementById("clearBtn").onclick = clearDisplay;
document.getElementById("deleteBtn").onclick = deleteLast;
document.getElementById("equalBtn").onclick = calculate;


document.addEventListener("keydown", (e) => {
  if ("0123456789+-*/.".includes(e.key)) {
    append(e.key);
  } else if (e.key === "Enter") {
    calculate();
  } else if (e.key === "Backspace") {
    deleteLast();
  } else if (e.key === "Escape") {
    clearDisplay();
  }
});
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) return "Cannot divide by zero";
  return a / b;
}

function calculate(operation) {
  const a = document.getElementById("a").value;
  const b = document.getElementById("b").value;
  const result = document.getElementById("result");
  if (a === "" || b === "") {
    result.textContent = "Please enter both numbers";
    return;
  }
  result.textContent = "Result: " + operation(Number(a), Number(b));
}

document.getElementById("add").addEventListener("click", () => calculate(add));
document.getElementById("sub").addEventListener("click", () => calculate(subtract));
document.getElementById("mul").addEventListener("click", () => calculate(multiply));
document.getElementById("div").addEventListener("click", () => calculate(divide));

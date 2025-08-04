const display = document.getElementById("display");
const buttons = document.querySelectorAll(".button-container button");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.getAttribute("data-value");

    if (value === "=") {
      calculate();
    } else if (value === "DEL") {
      del();
    } else {
      append(value);
    }
  });
});

function append(value) {
  display.value += value;
}

function del() {
  display.value = ""; 
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch (error) {
    display.value = "Error";
  }
}

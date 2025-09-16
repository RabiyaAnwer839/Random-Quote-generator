const inputBox = document.getElementById("inputBox");
const buttons = document.querySelectorAll("button");

let currentInput = "";

buttons.forEach(btn => {
  btn.addEventListener("click", (e) => {
    let value = e.target.textContent;

    if (value === "AC") {
      // Clear everything
      currentInput = "";
      inputBox.value = "";
    } 
    else if (value === "DEL") {
      // Remove last character
      currentInput = currentInput.slice(0, -1);
      inputBox.value = currentInput;
    } 
    else if (value === "=") {
      try {
        currentInput = eval(currentInput); // calculate
        inputBox.value = currentInput;
      } catch {
        inputBox.value = "Error";
        currentInput = "";
      }
    } 
    else {
      // Append clicked button
      currentInput += value;
      inputBox.value = currentInput;
    }
  });
});

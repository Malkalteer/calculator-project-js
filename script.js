
const display = document.getElementById("display");


const buttons = document.querySelectorAll("#buttons button");


buttons.forEach(button => {


  const value = button.dataset.value;


  const type = button.dataset.type;


  button.addEventListener("click", () => {


    if (display.textContent === "Error") {
      display.textContent = "0";
    }


    if (type === "clear") {
      display.textContent = "0";
      return;
    }


    if (type === "delete") {
      display.textContent = display.textContent.slice(0, -1);
      if (display.textContent.length === 0) {
        display.textContent = "0";
      }
      return;
    }


    if (type === "equal") {
      try {
        display.textContent = eval(display.textContent);
      } catch {
        display.textContent = "Error";
      }
      return;
    }


    if (value) {
      if (display.textContent == "0") {
        display.textContent = "";
      }
      display.textContent += value;
    }
  });
});

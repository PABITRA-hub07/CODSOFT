
    const display = document.getElementById("display");
    const buttons = document.querySelectorAll(".btn");

    // Variable to store the current mathematical expression
    let currentInput = "";

    /* HELPER FUNCTION: Handle Calculator Input
       Processes all calculator operations (clear, equals, input) */
    function handleInput(value) {
      if (value === "C") {
        currentInput = "";
        display.value = "";
      } else if (value === "=") {
        try {
          // Evaluate the expression and display result
          // Using Function constructor to safely evaluate the string
          const result = Function("return " + currentInput)();
          display.value = result;
          
          // Store result for continued calculations
          currentInput = result.toString();
        } catch (error) {
          display.value = "Error";
          currentInput = "";
        }
      } else {
        // Define operators to check for consecutive operator prevention
        const operators = ["+", "-", "*", "/", "%"];
        
        // Get the last character of current input
        const lastChar = currentInput.slice(-1);
        
        // Prevent consecutive operators (e.g., "1++2" or "5*/3")
        if (operators.includes(value) && operators.includes(lastChar)) {
          currentInput = currentInput.slice(0, -1) + value;
        } 
        else if (operators.includes(value) && currentInput === "" && value !== "-") {
          // Do nothing - don't add operator to empty input
          return;
        }
        // Prevent multiple decimal points in the same number
        else if (value === ".") {
          // Get the last number segment (after the last operator)
          const segments = currentInput.split(/[\+\-\*\/\%]/);
          const lastSegment = segments[segments.length - 1];
          
          // Only add decimal if current number doesn't already have one
          if (!lastSegment.includes(".")) {
            currentInput += value;
          }
        }
        //add to current input
        else {
          currentInput += value;
        }
        
        display.value = currentInput;
      }
    }

    // Add click event listener to each button
    buttons.forEach(button => {
      button.addEventListener("click", () => {
        // Get the value attribute from the clicked button
        const value = button.getAttribute("data-value");
        handleInput(value);
      });
    });
    
    document.addEventListener("keydown", (event) => {
      const key = event.key;
      
      // Map keyboard keys to calculator values
      const keyMap = {
        "0": "0", "1": "1", "2": "2", "3": "3", "4": "4",
        "5": "5", "6": "6", "7": "7", "8": "8", "9": "9",
        "+": "+", "-": "-", "*": "*", "/": "/",
        "%": "%", ".": ".",
        "Enter": "=", "=": "=",
        "Escape": "C", "c": "C", "C": "C"
      };
      
      // If the pressed key is in our map, handle it
      if (keyMap[key]) {
        event.preventDefault(); // Prevent default browser behavior
        handleInput(keyMap[key]);
        
        // Visual feedback: briefly highlight the corresponding button
        const correspondingButton = document.querySelector(`[data-value="${keyMap[key]}"]`);
        if (correspondingButton) {
          correspondingButton.style.background = "#555";
          setTimeout(() => {
            correspondingButton.style.background = "";
          }, 100);
        }
      }
    });
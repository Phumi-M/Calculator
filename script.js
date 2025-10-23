let output = document.getElementById("outscreen");

// Function to display values on the screen
function display(num) {
    // Prevent multiple operators in a row
    const lastChar = output.value.slice(-1);
    const operators = ['+', '-', '*', '/', '%', '.'];
    if (operators.includes(lastChar) && operators.includes(num)) return;

    // Replace 'x' with '*' for multiplication
    if (num === 'x') num = '*';
    if (num === ',') num = '.'; // make comma act as decimal

    output.value += num;
}

// Clear the screen
function Clear() {
    output.value = "";
}

// Delete the last character
function del() {
    output.value = output.value.slice(0, -1);
}

// Calculate the result
function Calculate() {
    try {
        // Use eval safely
        output.value = eval(output.value);
    } catch (err) {
        output.value = "Error";
    }
}

// Allow keyboard input
document.addEventListener("keydown", function (event) {
    const key = event.key;
    if (!isNaN(key) || ['+', '-', '*', '/', '%', '.'].includes(key)) {
        display(key);
    } else if (key === 'Enter') {
        Calculate();
    } else if (key === 'Backspace') {
        del();
    } else if (key.toLowerCase() === 'c') {
        Clear();
    }
});

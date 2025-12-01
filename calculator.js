// Import the readline module for handling user input in the terminal
const readline = require('readline');

// Create an interface for reading from stdin and writing to stdout
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Array to store the history of calculations
// Each entry is an object with operands, operator, and result
let calculationHistory = [];

// Function to add a calculation to the history array
// This is called after each successful operation
function addToHistory(num1, operator, num2, result) {
  calculationHistory.push({
    operand1: num1,
    operand2: num2,
    operator: operator,
    result: result
  });
}

// Function to display the calculation history
// If history is empty, inform the user; otherwise, print each entry
function displayHistory() {
  if (calculationHistory.length === 0) {
    console.log('No calculations in history yet.');
  } else {
    console.log('\nCalculation History:');
    calculationHistory.forEach((calc, index) => {
      console.log(`${index + 1}. ${calc.operand1} ${calc.operator} ${calc.operand2} = ${calc.result}`);
    });
    console.log(''); // Add a blank line for readability
  }
}

// Arithmetic functions: each performs the operation, logs to history, and returns the result
function add(num1, num2) {
  const result = num1 + num2;
  addToHistory(num1, '+', num2, result);
  return result;
}

function subtract(num1, num2) {
  const result = num1 - num2;
  addToHistory(num1, '-', num2, result);
  return result;
}

function multiply(num1, num2) {
  const result = num1 * num2;
  addToHistory(num1, '*', num2, result);
  return result;
}

function divide(num1, num2) {
  if (num2 === 0) {
    console.log('Error: Division by zero is not allowed.');
    return null; // Return null to indicate failure, and don't add to history
  }
  const result = num1 / num2;
  addToHistory(num1, '/', num2, result);
  return result;
}

// Main menu function to handle user choices
function showMenu() {
  console.log('\nChoose an option:');
  console.log('1. Perform a calculation');
  console.log('2. View calculation history');
  console.log('3. Exit');
  rl.question('Enter your choice (1-3): ', (choice) => {
    switch (choice) {
      case '1':
        performCalculation();
        break;
      case '2':
        displayHistory();
        showMenu(); // Return to menu after displaying
        break;
      case '3':
        console.log('Goodbye!');
        rl.close();
        break;
      default:
        console.log('Invalid choice. Please try again.');
        showMenu();
    }
  });
}

// Function to handle performing a calculation
function performCalculation() {
  rl.question('Enter first number: ', (input1) => {
    const num1 = parseFloat(input1);
    if (isNaN(num1)) {
      console.log('Invalid number. Please try again.');
      return performCalculation();
    }

    rl.question('Enter operator (+, -, *, /): ', (operator) => {
      if (!['+', '-', '*', '/'].includes(operator)) {
        console.log('Invalid operator. Please try again.');
        return performCalculation();
      }

      rl.question('Enter second number: ', (input2) => {
        const num2 = parseFloat(input2);
        if (isNaN(num2)) {
          console.log('Invalid number. Please try again.');
          return performCalculation();
        }

        // Perform the calculation based on the operator
        let result;
        switch (operator) {
          case '+':
            result = add(num1, num2);
            break;
          case '-':
            result = subtract(num1, num2);
            break;
          case '*':
            result = multiply(num1, num2);
            break;
          case '/':
            result = divide(num1, num2);
            break;
        }

        // Only display result if calculation succeeded (not null for division by zero)
        if (result !== null) {
          console.log(`Result: ${result}`);
        }

        // Return to menu after calculation
        showMenu();
      });
    });
  });
}

// Start the program with a welcome message and show the menu
console.log('Welcome to the JavaScript Calculator!');
showMenu();

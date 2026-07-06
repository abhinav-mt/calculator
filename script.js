let currentInput = '0';
let shouldResetDisplay = false;

const display = document.getElementById('result');

function updateDisplay() {
    display.value = currentInput;
}

function clearDisplay() {
    currentInput = '0';
    updateDisplay();
}

function deleteChar() {
    if (currentInput.length === 1 || currentInput === 'Error') {
        currentInput = '0';
    } else {
        currentInput = currentInput.slice(0, -1);
    }
    updateDisplay();
}

function appendNumber(num) {
    if (currentInput === '0' || shouldResetDisplay || currentInput === 'Error') {
        currentInput = num;
        shouldResetDisplay = false;
    } else {
        if (currentInput.replace(/[^0-9]/g, '').length < 15) {
            currentInput += num;
        }
    }
    updateDisplay();
}

function appendOperator(operator) {
    if (currentInput === 'Error') return;

    if (shouldResetDisplay && operator !== '%') {
        shouldResetDisplay = false;
    }

    const lastChar = currentInput.slice(-1);
    const hasOperator = /[+\-*/]$/.test(currentInput);
    
    if (hasOperator) {
        if (operator === '%' && !hasOperator) {
             currentInput += operator;
        } else if (operator !== '%') {
             currentInput = currentInput.slice(0, -1) + operator;
        }
    } else {
        currentInput += operator;
    }
    shouldResetDisplay = false;
    updateDisplay();
}

function calculate() {
    if (currentInput === 'Error') return;

    try {
        let expression = currentInput.replace(/×/g, '*').replace(/÷/g, '/');
        
        // Handle percentages (e.g., 50% -> 50/100)
        expression = expression.replace(/([0-9.]+)%/g, '($1/100)');
        
        // Evaluate the mathematical expression safely
        let result = eval(expression);
        
        if (!isFinite(result) || isNaN(result)) {
            currentInput = 'Error';
        } else {
            // Round to 8 decimal places max to avoid precision issues
            currentInput = String(Math.round(result * 100000000) / 100000000);
        }
    } catch (error) {
        currentInput = 'Error';
    }
    
    shouldResetDisplay = true;
    updateDisplay();
}

// Add native keyboard support for calculator
document.addEventListener('keydown', (event) => {
    const key = event.key;
    
    if (/[0-9.]/.test(key)) {
        appendNumber(key);
    } else if (['+', '-', '*', '/', '%'].includes(key)) {
        appendOperator(key);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault(); // Prevent default action for enter
        calculate();
    } else if (key === 'Backspace') {
        deleteChar();
    } else if (key === 'Escape' || key === 'Delete') {
        clearDisplay();
    }
});

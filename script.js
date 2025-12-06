/* =====================================
   SUPER CALCULATOR - JavaScript Logic
   ===================================== */

// Global Variables
let currentExpression = '';
let scientificExpression = '';
let calculationHistory = [];
const MAX_HISTORY = 20;

// =====================================
// INITIALIZATION
// =====================================

document.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    initializeConverters();
    loadHistory();
    setupTabNavigation();
});

// =====================================
// TAB NAVIGATION
// =====================================

function setupTabNavigation() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.getAttribute('data-tab');
            
            // Remove active class from all tabs
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked tab
            button.classList.add('active');
            document.getElementById(tabName).classList.add('active');
        });
    });
}

// =====================================
// STANDARD CALCULATOR FUNCTIONS
// =====================================

function appendNumber(number) {
    currentExpression += number;
    updateDisplay();
}

function appendOperator(operator) {
    // Prevent multiple operators in a row (except for brackets)
    if (operator === '(' || operator === ')') {
        currentExpression += operator;
    } else {
        const lastChar = currentExpression.slice(-1);
        if (lastChar && !['+', '-', '*', '/', '%'].includes(lastChar)) {
            currentExpression += operator;
        }
    }
    updateDisplay();
}

function clearAll() {
    currentExpression = '';
    updateDisplay();
}

function backspace() {
    currentExpression = currentExpression.slice(0, -1);
    updateDisplay();
}

function updateDisplay() {
    const expressionElement = document.getElementById('expression');
    const resultElement = document.getElementById('result');
    
    expressionElement.textContent = currentExpression || '';
    
    // Try to evaluate and show preview
    if (currentExpression) {
        try {
            const preview = evaluateExpression(currentExpression);
            resultElement.textContent = preview;
        } catch {
            resultElement.textContent = currentExpression || '0';
        }
    } else {
        resultElement.textContent = '0';
    }
}

function calculate() {
    if (!currentExpression) return;
    
    try {
        const result = evaluateExpression(currentExpression);
        
        // Add to history
        addToHistory(currentExpression, result);
        
        // Update display
        document.getElementById('expression').textContent = currentExpression;
        document.getElementById('result').textContent = result;
        
        // Set result as new expression for continuous calculation
        currentExpression = result.toString();
    } catch (error) {
        document.getElementById('result').textContent = 'Error';
        setTimeout(() => {
            clearAll();
        }, 1500);
    }
}

function evaluateExpression(expr) {
    // Replace symbols for evaluation
    let evalExpr = expr
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/%/g, '/100');
    
    // Check for division by zero
    if (evalExpr.includes('/0') && !evalExpr.includes('/0.')) {
        throw new Error('Division by zero');
    }
    
    // Evaluate the expression
    const result = Function('"use strict"; return (' + evalExpr + ')')();
    
    // Round to avoid floating point errors
    return Math.round(result * 1000000000) / 1000000000;
}

// =====================================
// SCIENTIFIC CALCULATOR FUNCTIONS
// =====================================

function appendScientific(value) {
    scientificExpression += value;
    updateScientificDisplay();
}

function appendScientificFunc(func) {
    scientificExpression += func + '(';
    updateScientificDisplay();
}

function scientificClear() {
    scientificExpression = '';
    updateScientificDisplay();
}

function scientificBackspace() {
    scientificExpression = scientificExpression.slice(0, -1);
    updateScientificDisplay();
}

function scientificSquare() {
    scientificExpression += '**2';
    updateScientificDisplay();
}

function scientificCube() {
    scientificExpression += '**3';
    updateScientificDisplay();
}

function scientificPower() {
    scientificExpression += '**';
    updateScientificDisplay();
}

function scientificFactorial() {
    // Extract the last number
    const matches = scientificExpression.match(/(\d+)$/);
    if (matches) {
        const num = parseInt(matches[1]);
        const factResult = factorial(num);
        scientificExpression = scientificExpression.replace(/(\d+)$/, factResult.toString());
        updateScientificDisplay();
    }
}

function scientificAbs() {
    scientificExpression = 'Math.abs(' + scientificExpression + ')';
    updateScientificDisplay();
}

function factorial(n) {
    if (n < 0) return 0;
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

function updateScientificDisplay() {
    const expressionElement = document.getElementById('sci-expression');
    const resultElement = document.getElementById('sci-result');
    
    // Display user-friendly expression
    const displayExpr = scientificExpression
        .replace(/Math\.PI/g, 'π')
        .replace(/Math\.E/g, 'e')
        .replace(/Math\.sin/g, 'sin')
        .replace(/Math\.cos/g, 'cos')
        .replace(/Math\.tan/g, 'tan')
        .replace(/Math\.asin/g, 'sin⁻¹')
        .replace(/Math\.acos/g, 'cos⁻¹')
        .replace(/Math\.atan/g, 'tan⁻¹')
        .replace(/Math\.sqrt/g, '√')
        .replace(/Math\.log10/g, 'log')
        .replace(/Math\.log/g, 'ln')
        .replace(/Math\.abs/g, '|')
        .replace(/\*\*/g, '^');
    
    expressionElement.textContent = displayExpr || '';
    
    // Try to evaluate and show preview
    if (scientificExpression) {
        try {
            const preview = evaluateScientific(scientificExpression);
            resultElement.textContent = preview;
        } catch {
            resultElement.textContent = scientificExpression || '0';
        }
    } else {
        resultElement.textContent = '0';
    }
}

function scientificCalculate() {
    if (!scientificExpression) return;
    
    try {
        const result = evaluateScientific(scientificExpression);
        
        // Create display expression
        const displayExpr = scientificExpression
            .replace(/Math\.PI/g, 'π')
            .replace(/Math\.E/g, 'e')
            .replace(/Math\.sin/g, 'sin')
            .replace(/Math\.cos/g, 'cos')
            .replace(/Math\.tan/g, 'tan')
            .replace(/Math\.asin/g, 'sin⁻¹')
            .replace(/Math\.acos/g, 'cos⁻¹')
            .replace(/Math\.atan/g, 'tan⁻¹')
            .replace(/Math\.sqrt/g, '√')
            .replace(/Math\.log10/g, 'log')
            .replace(/Math\.log/g, 'ln')
            .replace(/\*\*/g, '^');
        
        // Add to history
        addToHistory(displayExpr, result);
        
        // Update display
        document.getElementById('sci-expression').textContent = displayExpr;
        document.getElementById('sci-result').textContent = result;
        
        // Set result as new expression
        scientificExpression = result.toString();
    } catch (error) {
        document.getElementById('sci-result').textContent = 'Error';
        setTimeout(() => {
            scientificClear();
        }, 1500);
    }
}

function evaluateScientific(expr) {
    // Replace operators
    let evalExpr = expr
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/\^/g, '**');
    
    // Evaluate using Function constructor with Math available
    const result = Function('"use strict"; return (' + evalExpr + ')')();
    
    // Round to avoid floating point errors
    return Math.round(result * 1000000000) / 1000000000;
}

// =====================================
// UNIT CONVERTER
// =====================================

const unitConversions = {
    length: {
        units: ['cm', 'm', 'km'],
        conversions: {
            'cm-m': 0.01,
            'm-cm': 100,
            'cm-km': 0.00001,
            'km-cm': 100000,
            'm-km': 0.001,
            'km-m': 1000
        }
    },
    weight: {
        units: ['g', 'kg'],
        conversions: {
            'g-kg': 0.001,
            'kg-g': 1000
        }
    },
    temperature: {
        units: ['C', 'F', 'K'],
        special: true // Uses special conversion functions
    }
};

function initializeConverters() {
    updateConverterUnits();
}

function updateConverterUnits() {
    const type = document.getElementById('converterType').value;
    const fromUnit = document.getElementById('fromUnit');
    const toUnit = document.getElementById('toUnit');
    
    // Clear existing options
    fromUnit.innerHTML = '';
    toUnit.innerHTML = '';
    
    // Add new options based on type
    const units = unitConversions[type].units;
    units.forEach((unit, index) => {
        const option1 = document.createElement('option');
        option1.value = unit;
        option1.textContent = unit;
        fromUnit.appendChild(option1);
        
        const option2 = document.createElement('option');
        option2.value = unit;
        option2.textContent = unit;
        toUnit.appendChild(option2);
    });
    
    // Set default selection (from = first, to = second)
    if (units.length > 1) {
        toUnit.value = units[1];
    }
    
    // Clear values
    document.getElementById('fromValue').value = '';
    document.getElementById('toValue').value = '';
}

function convertUnits() {
    const type = document.getElementById('converterType').value;
    const fromValue = parseFloat(document.getElementById('fromValue').value);
    const fromUnit = document.getElementById('fromUnit').value;
    const toUnit = document.getElementById('toUnit').value;
    const toValueElement = document.getElementById('toValue');
    
    if (isNaN(fromValue)) {
        toValueElement.value = '';
        return;
    }
    
    let result;
    
    if (type === 'temperature') {
        result = convertTemperature(fromValue, fromUnit, toUnit);
    } else {
        if (fromUnit === toUnit) {
            result = fromValue;
        } else {
            const conversionKey = `${fromUnit}-${toUnit}`;
            const factor = unitConversions[type].conversions[conversionKey];
            result = fromValue * factor;
        }
    }
    
    toValueElement.value = result.toFixed(4);
}

function convertTemperature(value, from, to) {
    if (from === to) return value;
    
    // Convert to Celsius first
    let celsius;
    if (from === 'C') celsius = value;
    else if (from === 'F') celsius = (value - 32) * 5/9;
    else if (from === 'K') celsius = value - 273.15;
    
    // Convert from Celsius to target
    if (to === 'C') return celsius;
    else if (to === 'F') return (celsius * 9/5) + 32;
    else if (to === 'K') return celsius + 273.15;
}

function swapUnits() {
    const fromUnit = document.getElementById('fromUnit');
    const toUnit = document.getElementById('toUnit');
    const fromValue = document.getElementById('fromValue');
    const toValue = document.getElementById('toValue');
    
    // Swap units
    const tempUnit = fromUnit.value;
    fromUnit.value = toUnit.value;
    toUnit.value = tempUnit;
    
    // Swap values
    const tempValue = fromValue.value;
    fromValue.value = toValue.value;
    toValue.value = '';
    
    // Recalculate
    convertUnits();
}

// =====================================
// CURRENCY CONVERTER
// =====================================

// Static exchange rates (base: USD)
const exchangeRates = {
    USD: 1,
    INR: 83.12,
    EUR: 0.92,
    GBP: 0.79
};

function convertCurrency() {
    const amount = parseFloat(document.getElementById('currencyFromValue').value);
    const fromCurrency = document.getElementById('currencyFrom').value;
    const toCurrency = document.getElementById('currencyTo').value;
    const toValueElement = document.getElementById('currencyToValue');
    
    if (isNaN(amount)) {
        toValueElement.value = '';
        return;
    }
    
    // Convert to USD first, then to target currency
    const amountInUSD = amount / exchangeRates[fromCurrency];
    const result = amountInUSD * exchangeRates[toCurrency];
    
    toValueElement.value = result.toFixed(2);
}

function swapCurrency() {
    const fromCurrency = document.getElementById('currencyFrom');
    const toCurrency = document.getElementById('currencyTo');
    const fromValue = document.getElementById('currencyFromValue');
    const toValue = document.getElementById('currencyToValue');
    
    // Swap currencies
    const tempCurrency = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = tempCurrency;
    
    // Swap values
    const tempValue = fromValue.value;
    fromValue.value = toValue.value;
    toValue.value = '';
    
    // Recalculate
    convertCurrency();
}

// =====================================
// HISTORY MANAGEMENT
// =====================================

function addToHistory(expression, result) {
    const historyItem = {
        expression: expression,
        result: result,
        timestamp: new Date().toLocaleString()
    };
    
    calculationHistory.unshift(historyItem);
    
    // Keep only last MAX_HISTORY items
    if (calculationHistory.length > MAX_HISTORY) {
        calculationHistory.pop();
    }
    
    saveHistory();
    displayHistory();
}

function displayHistory() {
    const historyList = document.getElementById('historyList');
    
    if (calculationHistory.length === 0) {
        historyList.innerHTML = '<p class="empty-history">No calculations yet</p>';
        return;
    }
    
    historyList.innerHTML = calculationHistory.map(item => `
        <div class="history-item">
            <div>
                <div class="history-expression">${item.expression}</div>
                <small style="opacity: 0.6;">${item.timestamp}</small>
            </div>
            <div class="history-result">= ${item.result}</div>
        </div>
    `).join('');
}

function clearHistory() {
    if (confirm('Are you sure you want to clear all history?')) {
        calculationHistory = [];
        saveHistory();
        displayHistory();
    }
}

function saveHistory() {
    localStorage.setItem('calculatorHistory', JSON.stringify(calculationHistory));
}

function loadHistory() {
    const saved = localStorage.getItem('calculatorHistory');
    if (saved) {
        calculationHistory = JSON.parse(saved);
        displayHistory();
    }
}

// =====================================
// PDF EXPORT
// =====================================

function exportToPDF() {
    if (calculationHistory.length === 0) {
        alert('No history to export!');
        return;
    }
    
    try {
        // Check if jsPDF is loaded
        if (typeof window.jspdf === 'undefined') {
            // Fallback to print method
            exportToPrint();
            return;
        }
        
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        // Add title
        doc.setFontSize(22);
        doc.setTextColor(159, 122, 234);
        doc.text('CalcX - Calculation History', 105, 20, { align: 'center' });
        
        // Add date
        doc.setFontSize(10);
        doc.setTextColor(100, 100, 100);
        doc.text(`Generated on: ${new Date().toLocaleString()}`, 105, 30, { align: 'center' });
        
        // Add table headers
        doc.setFontSize(12);
        doc.setTextColor(0, 0, 0);
        doc.setFont(undefined, 'bold');
        
        let yPos = 45;
        const leftMargin = 15;
        const colWidths = [80, 50, 50];
        
        // Draw header
        doc.text('Expression', leftMargin, yPos);
        doc.text('Result', leftMargin + colWidths[0], yPos);
        doc.text('Timestamp', leftMargin + colWidths[0] + colWidths[1], yPos);
        
        // Draw header line
        doc.setLineWidth(0.5);
        doc.line(leftMargin, yPos + 2, 195, yPos + 2);
        
        yPos += 10;
        doc.setFont(undefined, 'normal');
        doc.setFontSize(10);
        
        // Add history items
        calculationHistory.forEach((item, index) => {
            // Check if we need a new page
            if (yPos > 270) {
                doc.addPage();
                yPos = 20;
            }
            
            // Truncate long expressions
            const expr = item.expression.length > 35 ? 
                         item.expression.substring(0, 32) + '...' : 
                         item.expression;
            
            const result = String(item.result).substring(0, 20);
            const timestamp = item.timestamp.substring(0, 20);
            
            doc.text(expr, leftMargin, yPos);
            doc.text(result, leftMargin + colWidths[0], yPos);
            doc.text(timestamp, leftMargin + colWidths[0] + colWidths[1], yPos);
            
            yPos += 8;
            
            // Draw separator line every 5 items
            if ((index + 1) % 5 === 0) {
                doc.setDrawColor(200, 200, 200);
                doc.line(leftMargin, yPos - 2, 195, yPos - 2);
                yPos += 3;
            }
        });
        
        // Add footer
        const pageCount = doc.internal.getNumberOfPages();
        for (let i = 1; i <= pageCount; i++) {
            doc.setPage(i);
            doc.setFontSize(8);
            doc.setTextColor(150, 150, 150);
            doc.text(`Page ${i} of ${pageCount}`, 105, 290, { align: 'center' });
            doc.text('Powered by CalcX', 195, 290, { align: 'right' });
        }
        
        // Download the PDF
        doc.save(`CalcX-History-${new Date().toISOString().split('T')[0]}.pdf`);
        
    } catch (error) {
        console.error('PDF generation error:', error);
        // Fallback to print
        exportToPrint();
    }
}

// Fallback print function
function exportToPrint() {
    const printWindow = window.open('', '_blank');
    
    const historyHTML = calculationHistory.map(item => `
        <tr>
            <td>${item.expression}</td>
            <td>${item.result}</td>
            <td>${item.timestamp}</td>
        </tr>
    `).join('');
    
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>CalcX History</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    padding: 20px;
                    max-width: 800px;
                    margin: 0 auto;
                }
                h1 {
                    color: #9f7aea;
                    text-align: center;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 20px;
                }
                th, td {
                    border: 1px solid #ddd;
                    padding: 12px;
                    text-align: left;
                }
                th {
                    background-color: #9f7aea;
                    color: white;
                }
                tr:nth-child(even) {
                    background-color: #f9f9f9;
                }
                .footer {
                    margin-top: 30px;
                    text-align: center;
                    color: #666;
                }
            </style>
        </head>
        <body>
            <h1>CalcX - History</h1>
            <table>
                <thead>
                    <tr>
                        <th>Expression</th>
                        <th>Result</th>
                        <th>Timestamp</th>
                    </tr>
                </thead>
                <tbody>
                    ${historyHTML}
                </tbody>
            </table>
            <div class="footer">
                <p>Generated on ${new Date().toLocaleString()}</p>
            </div>
        </body>
        </html>
    `);
    
    printWindow.document.close();
    setTimeout(() => printWindow.print(), 500);
}

// =====================================
// THEME MANAGEMENT
// =====================================

function initializeTheme() {
    const savedTheme = localStorage.getItem('calculatorTheme') || 'minimal';
    changeTheme(savedTheme);
}

function changeTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('calculatorTheme', theme);
    updateThemeIcon(theme);
    closeThemeModal();
}

function updateThemeIcon(theme) {
    const themeIcon = document.querySelector('.theme-icon');
    const icons = {
        light: '☀️',
        dark: '🌙',
        neon: '⚡',
        minimal: '⬜',
        gradient: '🌈'
    };
    themeIcon.textContent = icons[theme] || '🌙';
}

// Theme toggle button handler
document.getElementById('themeToggle').addEventListener('click', () => {
    document.getElementById('themeModal').classList.add('active');
});

function closeThemeModal() {
    document.getElementById('themeModal').classList.remove('active');
}

// Close modal when clicking outside
document.getElementById('themeModal').addEventListener('click', (e) => {
    if (e.target.id === 'themeModal') {
        closeThemeModal();
    }
});

// =====================================
// VOICE INPUT
// =====================================

let recognition;
let isListening = false;

if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';
    
    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript.toLowerCase();
        processVoiceInput(transcript);
    };
    
    recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        stopVoiceInput();
    };
    
    recognition.onend = () => {
        stopVoiceInput();
    };
}

document.getElementById('voiceBtn').addEventListener('click', () => {
    if (isListening) {
        stopVoiceInput();
    } else {
        startVoiceInput();
    }
});

function startVoiceInput() {
    if (!recognition) {
        alert('Voice input is not supported in your browser. Please use Chrome, Edge, or Safari.');
        return;
    }
    
    isListening = true;
    recognition.start();
    document.getElementById('voiceIndicator').classList.add('active');
    document.querySelector('.voice-icon').textContent = '🔴';
}

function stopVoiceInput() {
    isListening = false;
    if (recognition) {
        recognition.stop();
    }
    document.getElementById('voiceIndicator').classList.remove('active');
    document.querySelector('.voice-icon').textContent = '🎤';
}

function processVoiceInput(transcript) {
    console.log('Voice input:', transcript);
    
    // Convert spoken words to mathematical expressions
    let expression = transcript
        .replace(/plus/g, '+')
        .replace(/add/g, '+')
        .replace(/minus/g, '-')
        .replace(/subtract/g, '-')
        .replace(/times/g, '*')
        .replace(/multiply/g, '*')
        .replace(/multiplied by/g, '*')
        .replace(/divided by/g, '/')
        .replace(/divide/g, '/')
        .replace(/square root of/g, 'Math.sqrt(')
        .replace(/square root/g, 'Math.sqrt(')
        .replace(/sqrt/g, 'Math.sqrt(')
        .replace(/squared/g, '**2')
        .replace(/cubed/g, '**3')
        .replace(/to the power of/g, '**')
        .replace(/power/g, '**')
        .replace(/zero/g, '0')
        .replace(/one/g, '1')
        .replace(/two/g, '2')
        .replace(/three/g, '3')
        .replace(/four/g, '4')
        .replace(/five/g, '5')
        .replace(/six/g, '6')
        .replace(/seven/g, '7')
        .replace(/eight/g, '8')
        .replace(/nine/g, '9')
        .replace(/point/g, '.')
        .replace(/\s+/g, '');
    
    // Check if square root needs closing parenthesis
    const openParens = (expression.match(/\(/g) || []).length;
    const closeParens = (expression.match(/\)/g) || []).length;
    if (openParens > closeParens) {
        expression += ')'.repeat(openParens - closeParens);
    }
    
    // Determine which calculator to use
    const activeTab = document.querySelector('.tab-content.active');
    if (activeTab.id === 'scientific') {
        scientificExpression = expression;
        updateScientificDisplay();
        // Auto-calculate after 1 second
        setTimeout(() => {
            scientificCalculate();
        }, 1000);
    } else {
        currentExpression = expression;
        updateDisplay();
        // Auto-calculate after 1 second
        setTimeout(() => {
            calculate();
        }, 1000);
    }
}

// =====================================
// KEYBOARD SUPPORT
// =====================================

document.addEventListener('keydown', (e) => {
    const activeTab = document.querySelector('.tab-content.active');
    
    // Only handle keyboard input on calculator tabs
    if (!['standard', 'scientific'].includes(activeTab.id)) {
        return;
    }
    
    const key = e.key;
    
    // Numbers
    if (/^[0-9.]$/.test(key)) {
        if (activeTab.id === 'scientific') {
            appendScientific(key);
        } else {
            appendNumber(key);
        }
    }
    
    // Operators
    if (['+', '-', '*', '/', '%'].includes(key)) {
        e.preventDefault();
        if (activeTab.id === 'scientific') {
            appendScientific(key);
        } else {
            appendOperator(key);
        }
    }
    
    // Brackets
    if (['(', ')'].includes(key)) {
        if (activeTab.id === 'scientific') {
            appendScientific(key);
        } else {
            appendOperator(key);
        }
    }
    
    // Enter = Calculate
    if (key === 'Enter') {
        e.preventDefault();
        if (activeTab.id === 'scientific') {
            scientificCalculate();
        } else {
            calculate();
        }
    }
    
    // Escape = Clear
    if (key === 'Escape') {
        if (activeTab.id === 'scientific') {
            scientificClear();
        } else {
            clearAll();
        }
    }
    
    // Backspace
    if (key === 'Backspace') {
        e.preventDefault();
        if (activeTab.id === 'scientific') {
            scientificBackspace();
        } else {
            backspace();
        }
    }
});

// =====================================
// UTILITY FUNCTIONS
// =====================================

// Add ripple effect to buttons
document.querySelectorAll('.btn, .tab-btn, .btn-action').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// =====================================
// PWA SERVICE WORKER REGISTRATION
// =====================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./service-worker.js')
            .then(registration => {
                console.log('✅ Service Worker registered successfully:', registration.scope);
            })
            .catch(error => {
                console.log('❌ Service Worker registration failed:', error);
            });
    });
}

// PWA Install prompt
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    console.log('💡 CalcX can be installed as an app!');
});

// Console welcome message
console.log('%c CalcX 🚀', 'font-size: 20px; font-weight: bold; color: #9f7aea;');
console.log('%c Built with HTML, CSS, and JavaScript', 'font-size: 14px; color: #6b46c1;');
console.log('%c Features: Standard Calculator, Scientific Mode, Unit Converter, Currency Converter, Voice Input, History & More!', 'font-size: 12px; color: #805ad5;');
console.log('%c 📱 Install as app: Click menu > Install CalcX', 'font-size: 12px; color: #9f7aea; font-weight: bold;');

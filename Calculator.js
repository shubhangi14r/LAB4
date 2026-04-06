import React, { useState } from 'react';
import './Calculator.css';

const Calculator = () => {
    // useState Hooks for state management 
    const [num1, setNum1] = useState('');
    const [num2, setNum2] = useState('');
    const [result, setResult] = useState(null);

    // Arrow function for handling operations 
    const handleOperation = (op) => {
        const val1 = Number(num1); // Type conversion 
        const val2 = Number(num2);

        if (op === '+') setResult(val1 + val2);
        else if (op === '-') setResult(val1 - val2);
        else if (op === '*') setResult(val1 * val2);
        else if (op === '/') {
            setResult(val2 !== 0 ? (val1 / val2).toFixed(2) : "Cannot divide by 0");
        }
    };

    return (
        <div className="calculator-container">
            {/* Student Identification */}
            <div className="id-header">
                <strong>Name:</strong> Shubhangi Ranjan <br />
                <strong>Reg No:</strong> 24BCT0080
            </div>

            <h2>React Calculator</h2>

            {/* Controlled components (inputs tied to state)  */}
            <input 
                type="number" 
                className="calc-input" 
                placeholder="First Number" 
                value={num1}
                onChange={(e) => setNum1(e.target.value)} 
            />
            <input 
                type="number" 
                className="calc-input" 
                placeholder="Second Number" 
                value={num2}
                onChange={(e) => setNum2(e.target.value)} 
            />

            <div className="button-grid">
                <button className="calc-btn" onClick={() => handleOperation('+')}>Add (+)</button>
                <button className="calc-btn" onClick={() => handleOperation('-')}>Sub (-)</button>
                <button className="calc-btn" onClick={() => handleOperation('*')}>Mul (×)</button>
                <button className="calc-btn" onClick={() => handleOperation('/')}>Div (÷)</button>
            </div>

            {result !== null && (
                <div className="result-display">
                    <h3>Result: {result}</h3>
                </div>
            )}
        </div>
    );
};

export default Calculator;


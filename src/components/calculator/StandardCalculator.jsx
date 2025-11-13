// src/components/calculator/StandardCalculator.jsx
import React, { useState, useEffect } from 'react';
import Value from '../layout/Value'; 
import CalBtn from '../calculator2/CalBtn';
// ====================================================================
// NEW COMPONENT: StandardCalculator (Converted from index.html/index.js)
// ====================================================================
const StandardCalculator = () => {
    // State variables mirror the original global variables
    const [screen, setScreen] = useState('0');
    const [firstNumber, setFirstNumber] = useState(0);
    const [operator, setOperator] = useState('?');
    const [lastOperator, setLastOperator] = useState('?');
    const [lastNumber, setLastNumber] = useState(0);

    // --- Core Logic ---

    // Function to handle number button clicks
    const numberClicked = (num) => {
        setScreen(prevScreen => {
            if (prevScreen === 'Error') return num.toString();
            if (prevScreen === '0') return num.toString();
            // Allow input up to 9 characters (based on original index.js)
            if (prevScreen.length >= 9) return prevScreen;
            return prevScreen + num.toString();
        });
        setLastOperator('?'); // Clear last operator on new number input
    };

    // Function to handle dot (.) button click
    const dotClicked = () => {
        setScreen(prevScreen => {
            if (prevScreen === 'Error') return '0.';
            if (prevScreen.includes('.')) return prevScreen;
            return prevScreen + '.';
        });
    };

    // Function to handle +/- button click
    const signClicked = () => {
        setScreen(prevScreen => {
            if (prevScreen === 'Error') return '0';
            if (prevScreen === '0') return '0';
            const num = parseFloat(prevScreen);
            // Handle number formatting to prevent excessive length after sign change
            let result = (num * -1).toString();
            if (result.length > 9 && result.includes('.')) {
                // Keep it simple by substring or rounding if necessary
                result = parseFloat(result).toPrecision(8).toString();
            }
            return result.substring(0, 9);
        });
    };

    // Function to handle CE (Clear Entry/All) button
    const ceClicked = () => {
        setScreen('0');
        setFirstNumber(0);
        setOperator('?');
        setLastOperator('?');
        setLastNumber(0);
    };

    // Function to execute the current operation
    const calculate = (num1, num2, op) => {
        if (op === '+') return num1 + num2;
        if (op === '-') return num1 - num2;
        if (op === 'x') return num1 * num2;
        if (op === '÷') {
            if (num2 === 0) return 'Error'; // Handle division by zero
            return num1 / num2;
        }
        return num1;
    };

    // Function to handle special unary operations (sqrt, percent, 1/x)
    const unaryOperation = (op) => {
        const num = parseFloat(screen);
        if (isNaN(num)) return;

        let result;
        if (op === 'sqrt') {
            if (num < 0) {
                result = 'Error'; // ERROR FIX: Handle negative square root
            }
            else result = Math.sqrt(num);
        } else if (op === 'percent') {
            // Percent usually operates on the firstNumber, but here we just convert current value to a fraction
            result = num / 100;
        } else if (op === '1/x') {
            if (num === 0) result = 'Error';
            else result = 1 / num;
        }

        if (result === 'Error') {
            setScreen('Error');
            setFirstNumber(0);
            setOperator('?');
            setLastOperator('?');
            setLastNumber(0);
        } else {
            setScreen(result.toString().substring(0, 9));
        }
    };


    // Function to handle Equal button
    const equalClicked = () => {
        let result = Number(screen);
        let currentFirstNumber = firstNumber;
        let currentOperator = operator;
        let currentLastNumber = lastNumber;
        let currentLastOperator = lastOperator;
        const secondNumber = Number(screen);

        if (currentOperator !== '?') {
            // 1. First time '=' pressed (op is active)
            result = calculate(currentFirstNumber, secondNumber, currentOperator);

            // Save state for repeating '=' (original logic)
            currentLastOperator = currentOperator;
            currentLastNumber = secondNumber;
            currentOperator = '?';

        } else if (currentLastOperator !== '?') {
            // 2. Repeating '=' pressed (op is '?')
            result = calculate(currentFirstNumber, currentLastNumber, currentLastOperator);
        } else {
            // No operation to perform, do nothing
            return;
        }

        // Handle error state
        if (result === 'Error' || isNaN(result) || !isFinite(result)) {
            setScreen('Error');
            setFirstNumber(0);
            setOperator('?');
            setLastOperator('?');
            setLastNumber(0);
            return;
        }
        
        // Update states
        const newScreen = result.toString().substring(0, 9);
        setScreen(newScreen);
        setFirstNumber(result);
        setOperator(currentOperator);
        setLastOperator(currentLastOperator);
        setLastNumber(currentLastNumber);
    };

    // Function to handle Operator buttons (+/- / * / ÷)
    const operatorClicked = (op) => {
        if (screen !== '' && screen !== 'Error') {
            setFirstNumber(Number(screen));
            setOperator(op);
            setScreen('0'); // Clear screen for next number input
            setLastOperator('?'); // Reset for multi-step calculations
        }
    };

    // --- Keyboard Event Handling (useEffect) ---
    useEffect(() => {
        // Create a mapping for event handlers to avoid re-creating inline functions for every keydown
        const handlers = {
            '0': () => numberClicked(0), '1': () => numberClicked(1), '2': () => numberClicked(2),
            '3': () => numberClicked(3), '4': () => numberClicked(4), '5': () => numberClicked(5),
            '6': () => numberClicked(6), '7': () => numberClicked(7), '8': () => numberClicked(8),
            '9': () => numberClicked(9),
            '+': () => operatorClicked('+'), '-': () => operatorClicked('-'), 
            '*': () => operatorClicked('x'), 'x': () => operatorClicked('x'),
            '/': (e) => { e.preventDefault(); operatorClicked('÷'); },
            'Enter': equalClicked, '=': equalClicked,
            'Escape': ceClicked, '.': dotClicked
        };
        
        const checkKeyBoard = (event) => {
            const handler = handlers[event.key];
            if (handler) {
                handler(event);
            }
        };

        document.addEventListener('keydown', checkKeyBoard);
        
        // The dependencies are necessary because the handlers call functions that rely on the latest state
        return () => document.removeEventListener('keydown', checkKeyBoard);
    }, [screen, firstNumber, operator, lastOperator, lastNumber]); 

    return (
        <div className="p-8 bg-gray-100 rounded-xl shadow-inner w-full flex justify-center">
            <div className="flex flex-col items-center">
                <h2 className="text-2xl font-extrabold text-indigo-700 mb-6 border-b pb-3 w-full text-center">
                    🧮 Standard Calculator (Week 5 Content)
                </h2>

                {/* Calculator Container - Sleek Dark/Gray Theme */}
                <div className="p-2 border-none rounded-2xl bg-gray-600 shadow-2xl w-[320px]">
                    
                    {/* Screen */}
                    <div className="bg-white text-right p-4 rounded-xl mb-3 text-4xl font-mono overflow-hidden shadow-inner text-gray-900">
                        {screen}
                    </div>

                    {/* Button Grid (5x5 layout) */}
                    <div className="grid grid-cols-5 gap-1">
                        
                        {/* Row 1 */}
                        <CalBtn disabled>MC</CalBtn>
                        <CalBtn disabled>MR</CalBtn>
                        <CalBtn disabled>M+</CalBtn>
                        <CalBtn disabled>M−</CalBtn>
                        <CalBtn onClick={ceClicked}>CE</CalBtn>
                        
                        {/* Row 2 */}
                        <CalBtn onClick={() => numberClicked(7)}>7</CalBtn>
                        <CalBtn onClick={() => numberClicked(8)}>8</CalBtn>
                        <CalBtn onClick={() => numberClicked(9)}>9</CalBtn>
                        <CalBtn isActive={operator === '÷'} onClick={() => operatorClicked('÷')}>÷</CalBtn>
                        <CalBtn onClick={() => unaryOperation('sqrt')}>√</CalBtn>
                        
                        {/* Row 3 */}
                        <CalBtn onClick={() => numberClicked(4)}>4</CalBtn>
                        <CalBtn onClick={() => numberClicked(5)}>5</CalBtn>
                        <CalBtn onClick={() => numberClicked(6)}>6</CalBtn>
                        <CalBtn isActive={operator === 'x'} onClick={() => operatorClicked('x')}>×</CalBtn>
                        <CalBtn onClick={() => unaryOperation('percent')}>%</CalBtn>
                        
                        {/* Row 4 */}
                        <CalBtn onClick={() => numberClicked(1)}>1</CalBtn>
                        <CalBtn onClick={() => numberClicked(2)}>2</CalBtn>
                        <CalBtn onClick={() => numberClicked(3)}>3</CalBtn>
                        <CalBtn isActive={operator === '-'} onClick={() => operatorClicked('-')}>−</CalBtn>
                        <CalBtn onClick={() => unaryOperation('1/x')}>1/x</CalBtn>
                        
                        {/* Row 5 */}
                        <CalBtn onClick={() => numberClicked(0)}>0</CalBtn>
                        <CalBtn onClick={dotClicked}>.</CalBtn>
                        <CalBtn onClick={signClicked}>±</CalBtn>
                        <CalBtn isActive={operator === '+'} onClick={() => operatorClicked('+')}>+</CalBtn>
                        <CalBtn onClick={equalClicked}>=</CalBtn>
                    </div>
                </div>
                
                {/* Student Info */}
                <div className="mt-4 text-sm font-semibold text-gray-700">
                    67167855 นายกฤตณัฐ อิ้วสมจิตร
                </div>
            </div>
        </div>
    );
};

export default StandardCalculator;
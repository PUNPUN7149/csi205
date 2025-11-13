// src/components/calculator/CalBtn.jsx
import React from 'react';

// Generic button style for the calculator
const CalBtn = ({ children, onClick, isActive, disabled }) => {
        
    // Base styling for the modern look
    const baseClass = "m-0.5 w-12 h-12 rounded-lg font-bold shadow-md transition-all duration-100 active:scale-90 text-xl";
    let colorClass = "";

    if (disabled) {
        colorClass = "bg-gray-500 text-gray-700 cursor-not-allowed shadow-inner opacity-70";
    } else if (isActive) {
        // Active operator (Yellow highlight)
        colorClass = "bg-yellow-400 text-gray-900 shadow-lg shadow-yellow-400/50 hover:bg-yellow-500";
    } else {
        switch (children) {
            // Special Buttons (MC, MR, M+, M-, Sqrt, %, 1/x, ., ±)
            case 'MC':
            case 'MR':
            case 'M+':
            case 'M−':
            case '1/x':
            case '%':
            case '±':
            case '.':
            case '√':
                colorClass = "bg-gray-300 text-gray-800 hover:bg-gray-400 shadow-sm";
                break;
            // Operator Buttons (÷, x, -, +)
            case '÷':
            case '×':
            case '−':
            case '+':
                colorClass = "bg-gray-400 text-gray-800 hover:bg-gray-500 shadow-sm";
                break;
            // CE Button
            case 'CE':
                colorClass = "bg-red-400 text-white hover:bg-red-500 shadow-sm";
                break;
            // Equals Button
            case '=':
                colorClass = "bg-green-500 text-white hover:bg-green-600 shadow-lg shadow-green-500/50";
                break;
            // Number Buttons (0-9)
            default:
                colorClass = "bg-gray-200 text-gray-800 hover:bg-gray-300 shadow-md";
        }
    }
    
    // Ensure consistent styling for number buttons (0-9)
    if (children >= '0' && children <= '9' && !isActive) {
        colorClass = "bg-gray-200 text-gray-800 hover:bg-gray-300 shadow-md";
    }


    return (
        <button
            className={`${baseClass} ${colorClass}`}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    );
};

export default CalBtn;
// src/components/pages/CalculatorContent.jsx
import React from 'react';
import StandardCalculator from '../Calculator/StandardCalculator';
// Calculator Page: Now contains the Standard Calculator
const CalculatorContent = () => {
    return (
        <div className="p-8 bg-white rounded-xl shadow-2xl text-center text-gray-800 w-full">
            <StandardCalculator />
        </div>
    );
};

export default CalculatorContent;
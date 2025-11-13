// src/components/pages/ComponentContent.jsx
import React from 'react';
import Counter from '../shared/Counter';
import Timer from '../shared/Timer';
import Adder from '../shared/Adder';
import Temperatures from '../shared/Temperatures';

// Component Page: Counter and Timer + Calculator Components
const ComponentContent = () => {
    return (
        <div className="p-6 bg-white rounded-xl shadow-2xl w-full">
            <h2 className="text-2xl font-extrabold text-indigo-700 mb-6 border-b pb-3">🧱 Component (Week 6 Content)</h2>
            
            {/* Row 1: Counter and Timer - 2 Columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <Counter />
                <Timer />
            </div>

            {/* Row 2: Adder and Temperature Converter - 2 Columns (Adder smaller, Temp Converter expanding) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                {/* Adder: Fixed smaller size, centered in its column */}
                <div className="lg:col-span-1 flex justify-center">
                    <Adder />
                </div>
                
                {/* Temperature Converter: Takes remaining space (2/3) */}
                <div className="lg:col-span-2">
                    <Temperatures />
                </div>
            </div>
        </div>
    );
};

export default ComponentContent;
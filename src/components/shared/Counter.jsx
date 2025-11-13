// src/components/shared/Counter.jsx
import React, { useState } from 'react';
import Value from '../layout/Value';

// 2. Component: Counter 
const Counter = () => {
    const [count, setCount] = useState(0);
    
    return (
      <div className="border border-indigo-200 rounded-xl shadow-lg p-6 bg-white text-center w-full">
        <h5 className="font-bold text-xl text-indigo-600 mb-4">COUNTER</h5>
        <div className="flex justify-center items-center space-x-4">
          <button
            className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-xl shadow-md transition duration-150 active:scale-95"
            onClick={() => setCount((prev) => prev - 1)}
            aria-label="Decrement count"
          >
            –
          </button>
          <span className="text-4xl font-extrabold border-2 border-indigo-400 rounded-xl px-6 py-3 bg-indigo-50 text-indigo-900 min-w-[80px]">
            <Value value={count} type="integer" />
          </span>
          <button
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-xl shadow-md transition duration-150 active:scale-95"
            onClick={() => setCount((prev) => prev + 1)}
            aria-label="Increment count"
          >
            +
          </button>
        </div>
      </div>
    );
};

export default Counter;
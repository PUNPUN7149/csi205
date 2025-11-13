// src/components/shared/Adder.jsx
import React, { useState } from 'react';
import Value from '../layout/Value';

// 3. Component: Adder 
const Adder = () => {
    const [a, setA] = useState(0);
    const [b, setB] = useState(0);
  
    const sum = parseFloat(a) + parseFloat(b);
  
    return (
      <div className="border border-indigo-200 rounded-xl shadow-lg p-6 bg-white text-center w-full max-w-xs">
        <h5 className="font-bold text-xl text-indigo-600 mb-4">ADDER</h5>
        
        {/* Sum Display */}
        <div className="mb-4 flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 text-sm">
          <span className="bg-gray-200 text-gray-800 font-medium px-3 py-1 rounded-full">
            A = {a}
          </span>
          <span className="bg-indigo-500 text-white font-extrabold px-4 py-1 rounded-full text-lg shadow-md">
            A + B = <Value value={sum} />
          </span>
          <span className="bg-gray-200 text-gray-800 font-medium px-3 py-1 rounded-full">
            B = {b}
          </span>
        </div>
  
        {/* Control Buttons */}
        <div className="flex justify-around mt-4">
          
          {/* Control A */}
          <div className="flex flex-col items-center">
            <p className="font-bold text-indigo-600 mb-2">A</p>
            <div className="flex items-center space-x-2">
              <button 
                  className="bg-red-500 hover:bg-red-600 text-white text-lg w-8 h-8 rounded-lg transition active:scale-95" 
                  onClick={() => setA(a - 1)}
                  aria-label="Decrement A"
              >
                  –
              </button>
              <span className="text-2xl font-bold text-gray-800 min-w-[30px]">{a}</span>
              <button 
                  className="bg-green-500 hover:bg-green-600 text-white text-lg w-8 h-8 rounded-lg transition active:scale-95" 
                  onClick={() => setA(a + 1)}
                  aria-label="Increment A"
              >
                  +
              </button>
            </div>
          </div>
  
          {/* Control B */}
          <div className="flex flex-col items-center">
            <p className="font-bold text-indigo-600 mb-2">B</p>
            <div className="flex items-center space-x-2">
              <button 
                  className="bg-red-500 hover:bg-red-600 text-white text-lg w-8 h-8 rounded-lg transition active:scale-95" 
                  onClick={() => setB(b - 1)}
                  aria-label="Decrement B"
              >
                  –
              </button>
              <span className="text-2xl font-bold text-gray-800 min-w-[30px]">{b}</span>
              <button 
                  className="bg-green-500 hover:bg-green-600 text-white text-lg w-8 h-8 rounded-lg transition active:scale-95" 
                  onClick={() => setB(b + 1)}
                  aria-label="Increment B"
              >
                  +
              </button>
            </div>
          </div>
        </div>
      </div>
    );
};

export default Adder;
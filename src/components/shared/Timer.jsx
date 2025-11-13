// src/components/shared/Timer.jsx
import React, { useState, useEffect } from 'react';

// 5. Component: Timer (Stopwatch)
const Timer = () => {
    const [seconds, setSeconds] = useState(0);
    const [running, setRunning] = useState(false);
    
    useEffect(() => {
      let timer;
      if (running) {
        timer = setInterval(() => {
          setSeconds((prev) => prev + 1);
        }, 1000);
      }
      return () => clearInterval(timer);
    }, [running]);
    
    const handleToggle = () => {
      setRunning((prev) => !prev);
    };
    
    const handleReset = () => {
      setRunning(false);
      setSeconds(0);
    };
    
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    
    const displayTime = () => {
      if (minutes > 0) {
        return `${minutes}m ${String(secs).padStart(2, '0')}s`;
      }
      return `${secs}s`;
    };
    
    return (
      <div className="border border-indigo-200 rounded-xl shadow-lg p-6 bg-white text-center w-full">
        <h5 className="font-bold text-xl text-indigo-600 mb-4">STOPWATCH TIMER</h5>
  
        {/* Time Display */}
        <div className="bg-gray-100 border-2 border-gray-300 p-3 mb-4 rounded-lg text-4xl font-mono text-gray-800 text-right shadow-inner">
          {displayTime()}
        </div>
  
        {/* Control Buttons */}
        <div className="flex space-x-2">
          
          {/* Reset Button */}
          <button
            onClick={handleReset}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-150 active:scale-95"
            aria-label="Reset timer"
          >
            ↻ Reset
          </button>
    
          {/* Run / Pause Button */}
          <button
            onClick={handleToggle}
            className={`flex-1 font-bold py-2 px-4 rounded-lg shadow-md transition duration-150 active:scale-95 
              ${running 
                  ? 'bg-yellow-500 hover:bg-yellow-600 text-gray-800' 
                  : 'bg-green-500 hover:bg-green-600 text-white'
              }`}
            aria-label={running ? "Pause timer" : "Run timer"}
          >
            {running ? "❚❚ Pause" : "▶ Run"}
          </button>
        </div>
      </div>
    );
};

export default Timer;
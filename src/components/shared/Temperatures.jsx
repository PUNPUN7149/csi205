// src/components/shared/Temperatures.jsx
import React, { useState, useEffect } from 'react';
import Value from '../layout/Value';

// 4. Component: Temperatures 
const Temperatures = () => {
    const [celsius, setCelsius] = useState(25.00);
    const [fahrenheit, setFahrenheit] = useState(77.00); 
    const [kelvin, setKelvin] = useState(298.15); 
    const [active, setActive] = useState("celsius");
  
    useEffect(() => {
      const c = parseFloat(celsius);
      const f = parseFloat(fahrenheit);
      const k = parseFloat(kelvin);
      
      if (isNaN(c) && isNaN(f) && isNaN(k)) return; 
  
      if (active === "celsius" && !isNaN(c)) {
          setFahrenheit((c * 9) / 5 + 32);
          setKelvin(c + 273.15);
      } else if (active === "fahrenheit" && !isNaN(f)) {
          const c_new = ((f - 32) * 5) / 9;
          setCelsius(c_new);
          setKelvin(c_new + 273.15);
      } else if (active === "kelvin" && !isNaN(k)) {
          const c_new = k - 273.15;
          setCelsius(c_new);
          setFahrenheit((c_new * 9) / 5 + 32);
      }
    }, [celsius, fahrenheit, kelvin, active]);
  
    const handleChange = (setter, name) => (e) => {
      setActive(name);
      setter(e.target.value === '' ? '' : e.target.value); 
    };
    
    const handleStep = (setter, name, step) => () => {
      setActive(name);
      setter(prev => {
          const num = parseFloat(prev);
          if (isNaN(num)) return step;
          return parseFloat((num + step).toFixed(2));
      });
    };
  
    const units = [
      { name: 'celsius', label: 'CELSIUS', value: celsius, setter: setCelsius, symbol: '°C' },
      { name: 'fahrenheit', label: 'FAHRENHEIT', value: fahrenheit, setter: setFahrenheit, symbol: '°F' },
      { name: 'kelvin', label: 'KELVIN', value: kelvin, setter: setKelvin, symbol: 'K' },
    ];
  
    return (
      <div className="p-4 bg-white rounded-lg shadow-inner w-full">
        <h6 className="font-bold text-lg text-indigo-700 mb-4 text-center">Temperature Converter</h6>
        <div className="flex flex-wrap justify-around gap-4">
          
          {units.map(({ name, label, value, setter, symbol }) => (
              <div key={name} className="flex flex-col items-center p-3 rounded-lg bg-indigo-50 min-w-[150px] flex-grow">
                  {/* Current Value Display */}
                  <div className="bg-indigo-600 text-white text-base font-semibold px-3 py-1 rounded-full mb-2 shadow-md">
                      <Value value={value} /> {symbol}
                  </div>
  
                  <p className="font-bold text-indigo-800 mb-2 text-xs">{label}</p>
                  
                  {/* Input and Stepper Controls */}
                  <div className="flex justify-center items-center space-x-2">
                      <button 
                          className="bg-red-500 hover:bg-red-600 text-white text-sm w-7 h-7 rounded-md transition active:scale-95" 
                          onClick={handleStep(setter, name, -1)}
                          aria-label={`Decrement ${label}`}
                      >
                          –
                      </button>
                      <input
                          type="number"
                          step="0.01"
                          className="w-16 text-center border-gray-300 rounded-lg p-1 text-sm focus:ring-indigo-500 focus:border-indigo-500"
                          value={value === 0 ? '' : value}
                          onChange={handleChange(setter, name)}
                          onFocus={() => setActive(name)}
                      />
                      <button 
                          className="bg-green-500 hover:bg-green-600 text-white text-sm w-7 h-7 rounded-md transition active:scale-95" 
                          onClick={handleStep(setter, name, 1)}
                          aria-label={`Increment ${label}`}
                      >
                          +
                      </button>
                  </div>
              </div>
          ))}
        </div>
      </div>
    );
};

export default Temperatures;
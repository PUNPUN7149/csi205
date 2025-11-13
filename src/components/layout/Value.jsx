// src/components/layout/Value.jsx
import React from 'react';

// ====================================================================
// 1. Helper Component: Value (Internal) - Shared utility
// ====================================================================
const Value = ({ value, type = 'real' }) => {
  if (value === '' || value === null || isNaN(value)) value = 0;
  
  let formattedValue;
  if (type === 'integer') {
    formattedValue = Math.round(value);
  } else {
    try {
        formattedValue = parseFloat(value).toFixed(2);
    } catch {
        formattedValue = '0.00';
    }
  }

  return <span>{formattedValue}</span>;
};

export default Value;
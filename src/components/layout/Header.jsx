// src/components/layout/Header.jsx
import React from 'react';

const Header = () => (
    <header className="w-full bg-indigo-600 p-4 shadow-xl">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-white">
            <h1 className="text-xl font-bold">React SPA to MPA Simulation</h1>
            <p className="text-sm">รหัสวิชา: CSI205</p>
        </div>
    </header>
);

export default Header;
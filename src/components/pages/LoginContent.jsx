import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext'; 

const LoginContent = ({ setPage }) => {
    const { login } = useAuth();
    const [username, setUsername] = useState('admin');
    const [password, setPassword] = useState('123');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        
        if (login(username, password)) {
            // **[การแก้ไข]** สำเร็จ: ย้ายไปหน้า Home
            setPage('Home'); 
        } else {
            setError('Invalid Username or Password. (Hint: admin/123)');
        }
    };

    return (
        <div className="p-8 bg-white rounded-xl shadow-2xl w-full max-w-md mx-auto">
            <h2 className="text-2xl font-extrabold text-indigo-700 mb-6 border-b pb-3 text-center">
                🔑 User Login
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                
                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                        <span className="block sm:inline">{error}</span>
                    </div>
                )}

                <div>
                    <label className="block text-sm font-medium text-gray-700">Username</label>
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                        placeholder="admin"
                        required
                    />
                </div>
                
                <div>
                    <label className="block text-sm font-medium text-gray-700">Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                        placeholder="123"
                        required
                    />
                </div>
                
                <button
                    type="submit"
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition"
                >
                    Log In
                </button>
            </form>
        </div>
    );
};

export default LoginContent;
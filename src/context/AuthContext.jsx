// src/context/AuthContext.jsx
import React, { createContext, useState, useContext } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(
        localStorage.getItem('isLoggedIn') === 'true'
    );
    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem('user')) || { name: 'Guest' }
    );
    
    const login = (username, password) => {
        if (username === 'admin' && password === '123') {
            const userData = { name: username };
            
            setIsLoggedIn(true);
            setUser(userData);
            
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('user', JSON.stringify(userData));
            
            return true;
        }
        return false;
    };

    const logout = () => {
        setIsLoggedIn(false);
        setUser({ name: 'Guest' });
        
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('user');
    };

    return (
        <AuthContext.Provider 
            value={{ 
                isLoggedIn, 
                user, 
                login, 
                logout 
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
// src/components/layout/Navbar.jsx
import React from 'react';
import { useCart } from '../../context/CartContext'; 
import { useAuth } from '../../context/AuthContext'; 

const Navbar = ({ currentPage, setPage }) => {
    const { totalItems } = useCart(); 
    const { isLoggedIn, user, logout } = useAuth(); 
    
    const pages = [
        { key: 'Home', label: 'Home', icon: '🏠' },
        { key: 'Animation', label: 'Animation', icon: '🎬' },
        { key: 'Calculator', label: 'Calculator', icon: '🧮' },
        { key: 'Component', label: 'Component', icon: '🧱' },
        { key: 'Todos', label: 'Todos', icon: '✅' }, 
        { key: 'Products', label: 'Products', icon: '✨' },
    ];
    
    const handleLogout = () => {
        logout();
        // **[การแก้ไข]** เปลี่ยนจาก setPage('Home') เป็น setPage('Login')
        setPage('Login'); 
    };

    return (
        <nav className="w-full bg-white shadow-md">
            <div className="max-w-7xl mx-auto p-2 flex flex-wrap justify-center md:justify-start gap-2">
                {pages.map(page => (
                    // แสดงปุ่มนำทางทั่วไปเมื่อ Login แล้ว หรือเป็นหน้า Home
                    (isLoggedIn || page.key === 'Home') && (
                        <button
                            key={page.key}
                            onClick={() => setPage(page.key)}
                            className={`px-4 py-2 text-sm font-semibold rounded-lg transition duration-150 shadow-sm relative ${
                                currentPage === page.key 
                                    ? 'bg-green-500 text-white hover:bg-green-600' 
                                    : 'bg-gray-100 text-indigo-700 hover:bg-gray-200'
                            }`}
                        >
                            {page.icon} {page.label}
                        </button>
                    )
                ))}
                
                {isLoggedIn && (
                    <button
                        key='Cart'
                        onClick={() => setPage('Cart')}
                        className={`px-4 py-2 text-sm font-semibold rounded-lg transition duration-150 shadow-sm relative ${
                            currentPage === 'Cart' 
                                ? 'bg-red-300 text-gray-900 hover:bg-red-400' 
                                : 'bg-red-200 text-gray-900 hover:bg-red-300'
                        }`}
                    >
                        <i className="bi bi-cart"></i> Cart
                        {totalItems > 0 && (
                            <span className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 
                                            bg-red-600 text-white text-xs font-bold 
                                            rounded-full w-5 h-5 flex items-center justify-center border-2 border-white">
                                {totalItems}
                            </span>
                        )}
                    </button>
                )}

                {isLoggedIn ? (
                    <button
                        onClick={handleLogout}
                        className="px-4 py-2 text-sm font-semibold rounded-lg transition duration-150 shadow-sm text-white bg-red-500 hover:bg-red-600 ml-4"
                    >
                        <i className="bi bi-box-arrow-right"></i> Logout ({user.name})
                    </button>
                ) : (
                    <button
                        onClick={() => setPage('Login')}
                        className={`px-4 py-2 text-sm font-semibold rounded-lg transition duration-150 shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 ml-4 ${
                            currentPage === 'Login' ? 'ring-2 ring-indigo-500 ring-offset-2' : ''
                        }`}
                    >
                        <i className="bi bi-person-fill"></i> Log In
                    </button>
                )}

            </div>
        </nav>
    );
};

export default Navbar;
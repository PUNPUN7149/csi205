// src/context/CartContext.jsx
import React, { createContext, useState, useContext } from 'react';

// Mock Data สำหรับ Products
const productData = [
    ['bg-lime-500', 'สีเขียวมะนาว', 9.36], ['bg-violet-700', 'สีม่วงเข้ม', 12.50], ['bg-pink-500', 'สีชมพูบานเย็น', 10.99],
    ['bg-green-400', 'สีเขียวสว่าง', 8.25], ['bg-indigo-500', 'สีน้ำเงินคราม', 15.00], ['bg-gray-500', 'สีเทาอ่อน', 6.75],
    ['bg-cyan-400', 'สีฟ้าอมเขียว', 11.99], ['bg-yellow-500', 'สีเหลืองทอง', 7.50], ['bg-gray-700', 'สีเทาเข้ม', 5.99],
    ['bg-orange-500', 'สีส้มสด', 13.50], ['bg-sky-500', 'สีฟ้าน้ำทะเล', 9.80], ['bg-blue-600', 'สีน้ำเงินเข้ม', 14.20],
    ['bg-amber-800', 'สีน้ำตาลทองแดง', 10.15], ['bg-yellow-800', 'สีเหลืองมัสตาร์ด', 8.85], ['bg-gray-300', 'สีเทาเงิน', 7.90],
    ['bg-green-700', 'สีเขียวเข้ม', 11.00], ['bg-red-500', 'สีแดงสด', 13.00], ['bg-blue-500', 'สีน้ำเงินสด', 9.99],
].map(([color, name, price], index) => ({
    id: index + 1,
    color,
    name,
    price: parseFloat(price).toFixed(2),
}));
export { productData };

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]); 

    const addToCart = (product) => {
        const itemExists = cartItems.find(item => item.id === product.id);
        if (!itemExists) {
            setCartItems(prevItems => [...prevItems, product]);
        }
    };

    const deleteFromCart = (id) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== id));
    };

    const totalItems = cartItems.length;
    const totalPrice = cartItems.reduce((sum, item) => sum + parseFloat(item.price), 0).toFixed(2);

    return (
        <CartContext.Provider 
            value={{ 
                cartItems, 
                addToCart, 
                deleteFromCart,
                totalItems,
                totalPrice
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
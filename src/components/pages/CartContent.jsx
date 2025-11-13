// src/components/pages/CartContent.jsx
import React from 'react';
// แก้ไข Path ให้ถูกต้องตามที่คาดการณ์
import { useCart } from '../../context/CartContext'; 

// Cart Item Component
const CartItem = ({ item }) => {
    const { deleteFromCart } = useCart();

    return (
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            
            {/* Left Section: Color Block, Name, Price */}
            <div className="flex items-center space-x-4">
                <div className={`w-16 h-16 rounded-md ${item.color}`}></div>
                <div>
                    <p className="font-semibold text-gray-800">{item.name} ({item.id})</p>
                    <p className="text-lg font-bold text-red-600">${item.price}</p>
                </div>
            </div>
            
            {/* Right Section: Delete Button */}
            <button
                onClick={() => deleteFromCart(item.id)}
                className="bg-red-500 text-white py-1 px-3 rounded-lg text-sm font-semibold hover:bg-red-600 transition active:scale-95"
            >
                Delete from Cart
            </button>
        </div>
    );
};

// Main Cart Content Component
const CartContent = () => {
    const { cartItems, totalItems, totalPrice } = useCart();

    return (
        <div className="p-8 bg-white rounded-xl shadow-2xl w-full">
            <h2 className="text-2xl font-extrabold text-indigo-700 mb-6 border-b pb-3 text-center">
                🛒 Cart Page
            </h2>

            {/* List of Cart Items */}
            <div className="border border-gray-300 rounded-lg mb-6 overflow-hidden">
                {cartItems.length === 0 ? (
                    <div className="p-6 text-center text-lg text-gray-500">
                        Your cart is empty.
                    </div>
                ) : (
                    cartItems.map(item => (
                        <CartItem key={item.id} item={item} />
                    ))
                )}
            </div>
            
            {/* Summary and Checkout */}
            <div className="text-center">
                <p className="text-xl font-bold text-gray-800 mb-4">
                    Products: {totalItems} items – Total Price: 
                    <span className="text-orange-600 ml-2">${totalPrice}</span>
                </p>
                
                {cartItems.length > 0 && (
                    <button
                        className="bg-yellow-500 text-gray-900 py-3 px-8 rounded-lg text-lg font-extrabold hover:bg-yellow-600 transition shadow-lg active:scale-95"
                        onClick={() => alert(`Proceeding to checkout for $${totalPrice}`)}
                    >
                        Checkout →
                    </button>
                )}
            </div>
        </div>
    );
};

export default CartContent;
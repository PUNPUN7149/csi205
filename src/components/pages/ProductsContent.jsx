// src/components/pages/ProductsContent.jsx
import React from 'react';
// แก้ไข Path ให้ถูกต้องตามที่คาดการณ์
import { productData, useCart } from '../../context/CartContext'; 

// Product Card Component (Reusable)
const ProductCard = ({ product }) => {
    const { addToCart, cartItems } = useCart();
    const isInCart = cartItems.some(item => item.id === product.id);

    const handleAddToCart = () => {
        addToCart(product);
    };

    return (
        <div className="p-4 border border-gray-200 rounded-lg shadow-md flex flex-col items-center bg-white">
            <div className={`w-24 h-24 rounded-md mb-2 ${product.color}`}></div>
            <p className="text-sm font-semibold text-gray-800">{product.name}</p>
            <p className="text-lg font-bold text-orange-600">${product.price}</p>
            
            <button
                onClick={handleAddToCart}
                disabled={isInCart}
                className={`mt-2 py-1 px-3 text-xs font-semibold rounded-lg transition-colors ${
                    isInCart 
                        ? 'bg-gray-400 text-gray-800 cursor-not-allowed'
                        : 'bg-blue-500 text-white hover:bg-blue-600 active:scale-95'
                }`}
            >
                {isInCart ? 'Added' : 'Add to Cart'}
            </button>
        </div>
    );
};

// Main Products Content Component
const ProductsContent = () => {
    return (
        <div className="p-8 bg-white rounded-xl shadow-2xl w-full">
            <h2 className="text-2xl font-extrabold text-indigo-700 mb-6 border-b pb-3 text-center">
                ✨ Products Gallery
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {productData.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default ProductsContent;
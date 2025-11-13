// src/App.jsx - Final Simple Router Simulation (useState-based)
import React, { useState } from 'react';
import Header from './components/Layout/Header';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
// Contexts
import { CartProvider } from './context/CartContext';
import { AuthProvider, useAuth } from './context/AuthContext'; 
// Pages
import HomeContent from './components/Pages/HomeContent';
import CalculatorContent from './components/Pages/CalculatorContent';
import AnimationContent from './components/Pages/AnimationContent';
import ComponentContent from './components/Pages/ComponentContent';
import TodosContent from './components/Pages/TodosContent';
import ProductsContent from './components/Pages/ProductsContent';
import CartContent from './components/Pages/CartContent';
import LoginContent from './components/Pages/LoginContent'; 

// ====================================================================
// 7. Main Application Component (Router Simulation)
// ====================================================================
const App = () => {
    // Tailwind CSS configuration and meta tags (คงเดิม)
    const tailwindScript = `
      <script src="https://cdn.tailwindcss.com"></script>
      <script>
        tailwind.config = {
          theme: {
            extend: {
              fontFamily: {
                sans: ['Inter', 'sans-serif'],
              },
              colors: {
                  primary: '#4F46E5', 
              }
            },
          }
        }
      </script>
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.1/font/bootstrap-icons.min.css">
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap" rel="stylesheet">
    `;

    const viewportMeta = '<meta name="viewport" content="width=device-width, initial-scale=1.0">';

    return (
        <>
            <div dangerouslySetInnerHTML={{ __html: viewportMeta + tailwindScript }} />
            <AuthProvider>
                <CartProvider> 
                    <MainAppContent />
                </CartProvider>
            </AuthProvider>
        </>
    );
}

// **คอมโพเนนต์หลักสำหรับจัดการ State และ Content Rendering**
const MainAppContent = () => {
    const { isLoggedIn } = useAuth();
    // State เริ่มต้น: Login หากยังไม่ Login, Home หาก Login แล้ว
    const [currentPage, setCurrentPage] = useState(isLoggedIn ? 'Home' : 'Login'); 
    
    const protectedPages = ['Todos', 'Calculator', 'Animation', 'Component', 'Products', 'Cart'];

    // 1. ตรรกะ Protected Route
    let actualPage = currentPage;
    if (protectedPages.includes(currentPage) && !isLoggedIn) {
        actualPage = 'Login';
    } else if (currentPage === 'Login' && isLoggedIn) {
        actualPage = 'Home'; // Redirect กลับไปหน้า Home หาก Login แล้ว
    }

    // 2. Function to render the correct content (The "Outlet")
    const renderContent = () => {
        switch (actualPage) {
            case 'Home': return <HomeContent />;
            case 'Login': return <LoginContent setPage={setCurrentPage} />; 
            case 'Calculator': return <CalculatorContent />;
            case 'Animation': return <AnimationContent />;
            case 'Component': return <ComponentContent />;
            case 'Todos': return <TodosContent />;
            case 'Products': return <ProductsContent />;
            case 'Cart': return <CartContent />;
            default: return <HomeContent />;
        }
    };

    // 3. Layout Control: หน้า Login จะไม่มี Header/Navbar/Footer
    if (actualPage === 'Login') {
        return (
            <div className="min-h-screen bg-gray-100 flex items-center justify-center font-sans">
                {renderContent()}
            </div>
        );
    }


    // 4. Layout มาตรฐานสำหรับหน้าอื่น ๆ ทั้งหมด
    return (
        <div className="min-h-screen bg-gray-100 flex flex-col font-sans">
            <Header />
            <Navbar currentPage={currentPage} setPage={setCurrentPage} /> 
            <main className="flex-grow p-4 md:p-8 flex justify-center items-start">
                <div className="w-full max-w-7xl">
                    {renderContent()}
                </div>
            </main>
            <Footer />
        </div>
    );
};


export default App;
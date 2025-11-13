// src/components/Todos/TodosApp.jsx
import React, { useState, useEffect, useCallback, useRef } from 'react';

const TodosApp = () => {
    // 1. STATE MANAGEMENT
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all'); 
    const [itemsPerPage, setItemsPerPage] = useState(10); 
    const [currentPage, setCurrentPage] = useState(1);
    const [showModal, setShowModal] = useState(false);
    const [newTodoTitle, setNewTodoTitle] = useState('');
    const [nextId, setNextId] = useState(1); // เก็บ ID สำหรับ Todo ถัดไป
    const newTodoInputRef = useRef(null); 
    
    // 2. DATA FETCHING (useEffect)
    useEffect(() => {
        const fetchTodos = async () => {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/todos');
                const data = await response.json();
                
                const initialTodos = data.slice(0, 20).map((todo) => ({
                    id: todo.id,
                    title: todo.title,
                    status: todo.completed ? 'done' : 'waiting', 
                    userId: todo.userId
                }));
                setTodos(initialTodos);
                
                // คำนวณ ID ถัดไปจากข้อมูลที่ดึงมา
                const maxId = initialTodos.length > 0 ? Math.max(...initialTodos.map(t => t.id)) : 0;
                setNextId(maxId + 1);

            } catch (error) {
                console.error("Failed to fetch todos:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchTodos();
    }, []);

    // 3. CORE LOGIC FUNCTIONS
    const toggleStatus = useCallback((id) => {
        setTodos(prevTodos => 
            prevTodos.map(todo => 
                todo.id === id 
                    ? { ...todo, status: todo.status === 'waiting' ? 'done' : 'waiting' }
                    : todo
            )
        );
    }, []);

    const deleteTodo = useCallback((id) => {
        setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
    }, []);

    const addTodo = useCallback(() => {
        if (!newTodoTitle.trim()) return;

        // ใช้ nextId ที่คำนวณไว้แล้ว
        const newId = nextId; 

        const newTodo = {
            id: newId,
            title: newTodoTitle.trim(),
            status: 'waiting', 
            userId: 1, 
        };

        setTodos(prevTodos => [newTodo, ...prevTodos]);
        setNewTodoTitle('');
        setShowModal(false);
        setCurrentPage(1); 
        
        // อัปเดต nextId สำหรับ Todo ถัดไปทันที
        setNextId(prevId => prevId + 1);

    }, [newTodoTitle, nextId]); 

    // 4. FILTERING & PAGINATION CALCULATIONS
    const filteredTodos = todos.filter(todo => {
        if (filter === 'waiting') {
            return todo.status === 'waiting';
        }
        return true; 
    });

    const totalPages = Math.ceil(filteredTodos.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedTodos = filteredTodos.slice(startIndex, startIndex + itemsPerPage);
    
    // 5. PAGINATION EFFECT
    useEffect(() => {
        if (currentPage > totalPages && totalPages > 0) {
            setCurrentPage(totalPages);
        } else if (totalPages === 0 && currentPage !== 1) {
            setCurrentPage(1);
        }
    }, [filteredTodos.length, itemsPerPage, totalPages, currentPage]);

    // Modal Focus Effect
    useEffect(() => {
        if (showModal && newTodoInputRef.current) {
            newTodoInputRef.current.focus();
        }
    }, [showModal]);


    // 🛑 LOADING/ERROR DISPLAY (ต้องอยู่หลัง Hooks ทั้งหมด)
    if (loading) {
        return <div className="p-8 text-center text-lg font-semibold text-indigo-700">Loading Todos...</div>;
    }


    // 6. RENDER PAGINATION CONTROLS
    const renderPaginationControls = () => {
        if (totalPages <= 1 && filteredTodos.length <= itemsPerPage) { 
            return null;
        }
        
        const baseClass = "px-3 py-1 text-sm font-semibold rounded-lg border border-indigo-400 text-indigo-700 hover:bg-indigo-50 transition disabled:opacity-50 disabled:cursor-not-allowed";

        return (
            <div className="flex justify-center items-center space-x-2 my-4">
                
                <button 
                    onClick={() => setCurrentPage(1)}
                    disabled={currentPage === 1}
                    className={baseClass}
                    aria-label="First page"
                >
                    First
                </button>
                
                <button 
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className={baseClass}
                    aria-label="Previous page"
                >
                    Previous
                </button>

                <span className="text-md font-bold text-gray-700 mx-2">
                    {currentPage} / {totalPages}
                </span>

                <button 
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                    className={baseClass}
                    aria-label="Next page"
                >
                    Next
                </button>

                <button 
                    onClick={() => setCurrentPage(totalPages)}
                    disabled={currentPage === totalPages}
                    className={baseClass}
                    aria-label="Last page"
                >
                    Last
                </button>
            </div>
        );
    };


    // 7. RENDER MAIN UI
    return (
        <div className="p-6 bg-white rounded-xl shadow-2xl text-gray-800 w-full">
            
            {/* Header and Add Button */}
            <header className="mb-6 border-b pb-3 grid grid-cols-3 items-center">
                
                <div></div>
                <h2 className="text-2xl font-extrabold text-indigo-700 text-center">
                    📋 Todos App
                </h2>
                <div className="flex justify-end">
                    <button 
                        onClick={() => {
                            // คำนวณ ID ใหม่ล่าสุดก่อนเปิด Modal
                            const maxCurrentId = todos.length > 0 ? Math.max(...todos.map(t => t.id)) : 0;
                            setNextId(maxCurrentId + 1);
                            setShowModal(true);
                        }} 
                        className="bg-blue-500 hover:bg-blue-600 text-white w-10 h-10 rounded-full shadow-lg transition active:scale-95 text-xl font-bold"
                        aria-label="Add new todo"
                    >
                        +
                    </button>
                </div>
            </header>

            {/* CONTROL AREA: Filter & Items per Page */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-4 p-3 bg-gray-100 rounded-lg shadow-inner">
                
                {/* Filter Control (Switch/Toggle) */}
                <div 
                    className="flex items-center space-x-3 select-none mb-3 md:mb-0"
                    onClick={() => {
                        setFilter(filter === 'waiting' ? 'all' : 'waiting');
                        setCurrentPage(1); 
                    }}
                >
                    <label className="flex items-center space-x-2 cursor-pointer">
                        <span className="font-semibold text-gray-700">Show only</span>
                        
                        {/* The Custom Switch Track/Handle */}
                        <div 
                            className={`relative w-10 h-6 rounded-full transition-colors duration-300 border-2 ${
                                filter === 'waiting' ? 'bg-blue-500 border-blue-500' : 'bg-white border-gray-300' 
                            }`}
                            role="switch"
                            aria-checked={filter === 'waiting'}
                        >
                            <div 
                                className={`absolute left-0.5 top-0.5 w-4 h-4 rounded-full shadow transform transition-transform duration-300 ${
                                    filter === 'waiting' 
                                        ? 'translate-x-4 bg-white' 
                                        : 'translate-x-0 bg-gray-400'
                                }`}
                            ></div>
                        </div>
                    </label>

                    {/* The 'waiting' Button/Label */}
                    <span 
                        className={`py-1 px-3 rounded-lg text-xs font-bold transition-colors shadow-sm ${
                            filter === 'waiting'
                                ? 'bg-yellow-400 text-gray-900 shadow-md'
                                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                        }`}
                        onClick={(e) => { e.stopPropagation(); }} 
                    >
                        Waiting <i className="bi bi-hourglass-split"></i>
                    </span>
                </div>

                {/* Items per Page Control */}
                <div>
                    <span className="font-semibold mr-2 text-sm text-gray-700">Display:</span>
                    <select
                        value={itemsPerPage}
                        onChange={(e) => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }}
                        className="p-2 border border-gray-300 rounded-lg text-sm focus:ring-indigo-500 focus:border-indigo-500"
                        aria-label="Items per page selection"
                    >
                        {[5, 10, 50, 100].map(size => (
                            <option key={size} value={size}>{size} items per page</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* TODO LIST TABLE */}
            <div className="overflow-x-auto shadow-lg rounded-lg border border-gray-200">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-800 text-white">
                        <tr>
                            <th className="px-4 py-3 text-center text-xs font-medium uppercase w-[4%]">ID</th> 
                            <th className="px-4 py-3 text-left text-xs font-medium uppercase w-full pl-4">Title</th> 
                            <th className="px-4 py-3 text-center text-xs font-medium uppercase w-[16%]">Status</th> 
                            <th className="px-4 py-3 text-center text-xs font-medium uppercase w-[10%]">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {paginatedTodos.length > 0 ? (
                            paginatedTodos.map((todo) => (
                                <tr key={todo.id} className="hover:bg-indigo-50 transition duration-150">
                                    
                                    <td className="px-4 py-3 text-center text-sm font-bold text-gray-900">{todo.id}</td> 
                                    
                                    <td className="px-4 py-3 text-left text-sm text-gray-700 w-full pl-4">{todo.title}</td>
                                    
                                    {/* Toggle Status Button */}
                                    <td className="px-4 py-3 whitespace-nowrap text-center">
                                        <button
                                            onClick={() => toggleStatus(todo.id)}
                                            className={`py-1 px-3 rounded-full text-xs font-bold transition-colors shadow-sm active:scale-95 ${
                                                todo.status === 'done'
                                                    ? 'bg-green-500 text-white hover:bg-green-600'
                                                    : 'bg-yellow-400 text-gray-900 hover:bg-yellow-500'
                                            }`}
                                            aria-label={`Change status of todo ${todo.id} to ${todo.status === 'done' ? 'waiting' : 'done'}`}
                                        >
                                            {todo.status === 'done' ? 'Done' : 'Waiting'} 
                                            <i className={`bi ${todo.status === 'done' ? 'bi-check-circle-fill' : 'bi-hourglass-split'}`}></i>
                                        </button>
                                    </td>
                                    
                                    {/* Delete Button */}
                                    <td className="px-4 py-3 whitespace-nowrap text-center">
                                        <button
                                            onClick={() => deleteTodo(todo.id)}
                                            className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition active:scale-95 shadow-sm"
                                            aria-label={`Delete todo ${todo.id}`}
                                        >
                                            <i className="bi bi-trash-fill"></i>
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" className="text-center py-6 text-gray-500 text-base">
                                    {filter === 'waiting' ? 'All tasks are done! 🎉' : 'No todos found.'}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            
            {/* PAGINATION CONTROLS */}
            {renderPaginationControls()}

            {/* ADD TODO MODAL */}
            {showModal && (
                <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center z-50 p-4">
                    <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-sm">
                        
                        {/* Title and Close Button */}
                        <header className="flex justify-between items-center mb-4 border-b pb-2">
                             <h5 className="text-xl font-bold text-indigo-700 flex items-center">
                                <span className="inline-flex items-center justify-center w-8 h-8 mr-3 bg-blue-500 text-white rounded-full">
                                    <i className="bi bi-plus text-lg"></i>
                                </span>
                                Add Todo
                            </h5>
                            <button 
                                onClick={() => setShowModal(false)} 
                                className="text-gray-400 hover:text-gray-600 transition"
                                aria-label="Close modal"
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </header>

                        {/* Display Next ID - ชิดซ้าย */}
                        <div className="mb-4 text-left"> 
                            <span className="text-gray-600 font-semibold mr-2">ID:</span>
                            <span className="px-3 py-1 bg-gray-200 text-gray-800 rounded-lg font-bold shadow-inner">
                                {nextId}
                            </span>
                        </div>
                        
                        {/* Title Label - ชิดซ้าย */}
                        <label htmlFor="newTodoTitle" className="text-gray-600 font-semibold block mb-1 text-left">Title:</label>
                        <input
                            id="newTodoTitle" 
                            ref={newTodoInputRef} 
                            type="text"
                            value={newTodoTitle}
                            onChange={(e) => setNewTodoTitle(e.target.value)}
                            placeholder="typing your todo title here..."
                            className="w-full p-3 border border-gray-300 rounded-lg mb-6 focus:ring-blue-400 focus:border-blue-400 shadow-inner"
                            onKeyDown={(e) => {if (e.key === 'Enter') addTodo()}}
                        />
                        
                        {/* ปุ่ม Close/Save */}
                        <div className="flex justify-end space-x-2">
                            <button 
                                onClick={() => {setShowModal(false); setNewTodoTitle('');}} 
                                className="bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 px-4 rounded-lg font-semibold transition shadow-md"
                            >
                                Close
                            </button>
                            <button 
                                onClick={addTodo}
                                disabled={!newTodoTitle.trim()}
                                className="bg-blue-400 hover:bg-blue-500 text-white py-2 px-4 rounded-lg font-semibold transition shadow-md disabled:bg-gray-400 disabled:shadow-none"
                            >
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TodosApp;
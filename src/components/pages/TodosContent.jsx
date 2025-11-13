// src/components/pages/TodosContent.jsx
import React from 'react';
import TodosApp from '../Todos/TodosApp'; 

const TodosContent = () => {
    return (
        <div className="p-8 bg-white rounded-xl shadow-2xl text-center text-gray-800 w-full">
            <TodosApp />
        </div>
    );
};

export default TodosContent;
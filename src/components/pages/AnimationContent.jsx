// src/components/pages/AnimationContent.jsx
import React from 'react';
import BouncingBallAnimation from '../animation/BouncingBallAnimation';
// Animation Page: Contains the Bouncing Ball Animation
const AnimationContent = () => (
    <div className="p-8 bg-white rounded-xl shadow-2xl text-gray-800 w-full">
        <BouncingBallAnimation />
    </div>
);

export default AnimationContent;
import React, { useState, useEffect, useRef } from 'react';
// **[แก้ไข Path รูปภาพ]** ให้ตรงกับชื่อไฟล์ที่คุณระบุ
import humanImage from '../../assets/student_profile.jpg'; // ใช้ student_profile.jpg
import logoImage from '../../assets/spa_logo.jpg';       // ใช้ spa_logo.jpg

// ====================================================================
// COMPONENT: BouncingBallAnimation 
// ====================================================================
const BouncingBallAnimation = () => {
    // Animation Constants
    const FIELD_WIDTH = 700;
    const FIELD_HEIGHT = 400;
    const BALL_DIAMETER = 100;
    const VX = 5;
    const VY = 5;
    const INTERVAL = 25; // ms
    
    const MAX_X = FIELD_WIDTH - BALL_DIAMETER - 2; 
    const MAX_Y = FIELD_HEIGHT - BALL_DIAMETER - 2; 

    // Ball style mapping
    const BALL_STYLES = {
        'None': { color: 'bg-gray-500', icon: '' },
        'Basketball': { color: 'bg-orange-500', icon: '🏀' },
        'Football': { color: 'bg-yellow-600', icon: '⚽' },
        'Volleyball': { color: 'bg-blue-300', icon: '🏐' },
        'Human': { color: 'bg-pink-500', icon: '' }, // ใช้รูปภาพ
        'Cartoon': { color: 'bg-purple-400', icon: '👾' },
        'Logo': { color: 'bg-indigo-600', icon: '' },  // ใช้รูปภาพ
    };

    // State
    const [running, setRunning] = useState(false);
    const [x, setX] = useState(MAX_X / 2); 
    const [y, setY] = useState(MAX_Y / 2); 
    const [goRight, setGoRight] = useState(true);
    const [goDown, setGoDown] = useState(true);
    const [selectedBallName, setSelectedBallName] = useState('None');
    
    const intervalRef = useRef(null);

    // --- Animation Logic ---
    useEffect(() => {
        if (running) {
            const intervalId = setInterval(() => {
                
                // 1. อัปเดต X (แนวนอน)
                setX(prevX => {
                    let newX = goRight ? prevX + VX : prevX - VX;
                    
                    // ตรวจสอบการชนขอบ
                    if (newX >= MAX_X) {
                        setGoRight(false);
                        newX = MAX_X;
                    } else if (newX <= 0) {
                        setGoRight(true);
                        newX = 0;
                    }
                    return newX;
                });
                
                // 2. อัปเดต Y (แนวตั้ง)
                setY(prevY => {
                    let newY = goDown ? prevY + VY : prevY - VY;
                    
                    // ตรวจสอบการชนขอบ
                    if (newY >= MAX_Y) {
                        setGoDown(false);
                        newY = MAX_Y;
                    } else if (newY <= 0) {
                        setGoDown(true);
                        newY = 0;
                    }
                    return newY;
                });
                
            }, INTERVAL);

            intervalRef.current = intervalId; 
            
            // Cleanup function 
            return () => clearInterval(intervalId);
        } else {
            if (intervalRef.current) clearInterval(intervalRef.current);
        }
        
        return () => {}; 
    }, [running, goRight, goDown, MAX_X, MAX_Y]); 

    // --- Button Handlers ---
    const runClicked = () => setRunning(prev => !prev);
    
    const ballClicked = (name) => {
        setSelectedBallName(name);
    };

    // --- Keyboard Control (useEffect) ---
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.code === "Space") {
                event.preventDefault();
                runClicked();
            }

            const keysMap = {
                "0": "None", "1": "Basketball", "2": "Football", 
                "3": "Volleyball", "4": "Human", "5": "Cartoon", "6": "Logo"
            };

            const selectedName = keysMap[event.key];
            if (selectedName) {
                ballClicked(selectedName);
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, []); 

    // ฟังก์ชันเรนเดอร์เนื้อหาลูกบอล (รูปภาพหรือไอคอน)
    const renderBallContent = () => {
        const imageClass = "w-full h-full rounded-full object-cover"; // สำหรับรูปภาพที่ต้องเต็มวงกลม
        switch (selectedBallName) {
            case 'Human':
                // ใช้รูปภาพนักศึกษา
                return <img src={humanImage} alt="Human" className={imageClass + " transform transition-transform duration-300 hover:scale-105"} />;
            case 'Logo':
                // ใช้รูปภาพโลโก้ (อาจจะมีการ padding เพื่อไม่ให้โลโก้ถูกตัดขอบ)
                return <img src={logoImage} alt="Logo" className={imageClass + " p-2 object-contain"} />;
            default:
                // ใช้ไอคอนหรือสีพื้นหลังสำหรับประเภทอื่นๆ
                return <span className="text-4xl">{BALL_STYLES[selectedBallName].icon}</span>;
        }
    };


    // --- Dynamic Styles ---
    const currentBallStyle = BALL_STYLES[selectedBallName];
    // ลบ currentBallStyle.color ออกจาก ballClass เมื่อเป็น Human/Logo เพราะจะใช้รูปภาพ
    const ballClass = `absolute flex items-center justify-center rounded-full transition-colors duration-300 ${
        selectedBallName === 'Human' || selectedBallName === 'Logo' ? 'bg-transparent' : currentBallStyle.color
    }`;
    const runButtonClass = running ? 'bg-yellow-500 text-gray-900 hover:bg-yellow-600' : 'bg-green-500 text-white hover:bg-green-600';

    return (
        <div className="p-8 bg-white rounded-xl shadow-2xl text-gray-800 w-full flex flex-col items-center">
            <h2 className="text-2xl font-extrabold text-orange-600 mb-6 border-b pb-3">
                🎬 Bouncing Ball Animation (Week 4 Content)
            </h2>

            {/* Animation Container */}
            <div className=""
                 style={{ width: FIELD_WIDTH + 'px', height: FIELD_HEIGHT + 'px' }}>
                
                {/* Animation Field */}
                <div id="field" 
                     className="w-full h-full relative overflow-hidden bg-contain bg-center bg-no-repeat"
                     style={{ 
                         backgroundImage: "linear-gradient(to bottom right, #e0f2f1, #b2dfdb)",
                     }}>
                    
                    {/* Ball */}
                    <div id="ball"
                         className={ballClass}
                         style={{ 
                             width: BALL_DIAMETER + 'px', 
                             height: BALL_DIAMETER + 'px', 
                             transform: `translate(${x}px, ${y}px)`, 
                             left: 0, top: 0,
                         }}>
                        {/* เรียกใช้ฟังก์ชัน renderBallContent แทน span */}
                        {renderBallContent()}
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="mt-6 p-4 bg-gray-100 rounded-lg shadow-md w-full flex flex-col md:flex-row justify-between items-center">
                
                {/* Run/Pause Button */}
                <button 
                    id="run" 
                    className={`font-bold py-3 px-6 rounded-lg shadow-lg transition active:scale-95 mb-4 md:mb-0 w-full md:w-auto ${runButtonClass}`}
                    onClick={runClicked}
                >
                    <i className={`bi ${running ? 'bi-pause' : 'bi-play'}`}></i>
                    &nbsp;{running ? 'PAUSE' : 'RUN'}
                </button>
                
                {/* Ball Select Buttons */}
               <div className="flex flex-wrap justify-center gap-2">
                    {Object.entries(BALL_STYLES).map(([name, { color }]) => (
                        <button
                            key={name}
                            onClick={() => ballClicked(name)}
                            className={`px-3 py-2 text-sm font-medium rounded-full transition-all duration-200 shadow-sm
                                ${selectedBallName === name 
                                    ? `${color} text-white shadow-md scale-105` 
                                    : 'bg-white text-gray-700 hover:bg-gray-200 border border-gray-300'
                                }`}
                        >
                            {name}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BouncingBallAnimation;
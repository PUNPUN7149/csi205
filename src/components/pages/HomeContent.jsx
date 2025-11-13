// src/components/pages/HomeContent.jsx
import React from 'react';
// **[แก้ไข]** นำเข้ารูปภาพนักศึกษา (เปลี่ยน 'student_profile.jpg' เป็นชื่อไฟล์ของคุณ)
import studentImage from '../../assets/student_profile.jpg'; // ตรวจสอบ Path ให้ถูกต้อง

const HomeContent = () => {
    return (
        <div className="p-8 bg-white rounded-xl shadow-2xl w-full">
            <h2 className="text-2xl font-extrabold text-indigo-700 mb-6 border-b pb-3 flex items-center justify-between">
                <span>🏠 Home: Student Information</span>
                {/* เพิ่มรูปภาพนักศึกษาทางขวาของหัวข้อ */}
                <img 
                    src={studentImage} 
                    alt="Student Profile" 
                    className="w-20 h-20 rounded-full object-cover border-2 border-indigo-300" 
                />
            </h2>
            <p className="text-gray-600 mb-8">ท่านสามารถดูข้อมูลและเข้าถึงเมนูต่างๆ และปรับแต่งฟังก์ชันเองได้</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* ข้อมูลด้านซ้าย */}
                <div className="bg-blue-50 p-6 rounded-lg shadow-inner">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">รหัสวิชา :</h3>
                    <p className="text-gray-700 text-xl">CSI205</p>
                </div>
                <div className="bg-blue-50 p-6 rounded-lg shadow-inner">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">ชื่อ-สกุล:</h3>
                    <p className="text-gray-700 text-xl">กฤตณัฐ อิ้วสมจิตร</p>
                </div>
                <div className="bg-blue-50 p-6 rounded-lg shadow-inner">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">รหัสนักศึกษา:</h3>
                    <p className="text-gray-700 text-xl">67167855</p>
                </div>
                <div className="bg-blue-50 p-6 rounded-lg shadow-inner">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">ชั้นปี/วิชาเอก:</h3>
                    <p className="text-gray-700 text-xl">ปี 2 / วิทยาการคอมพิวเตอร์</p>
                </div>
            </div>

            {/* เพิ่มรูปภาพนักศึกษาที่นี่ หากต้องการแสดงเป็นรูปใหญ่แยกต่างหาก */}
            {/* <div className="text-center mt-8">
                <img 
                    src={studentImage} 
                    alt="Student Profile" 
                    className="w-48 h-48 rounded-full object-cover mx-auto border-4 border-indigo-400 shadow-lg" 
                />
                <p className="mt-4 text-xl font-bold text-indigo-700">Student Profile</p>
            </div>
            */}

        </div>
    );
};

export default HomeContent;
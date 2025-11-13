// src/components/layout/Footer.jsx
import React from 'react';

const Footer = () => (
    <footer className="w-full bg-indigo-600 p-4 mt-8 shadow-xl">
        <div className="max-w-7xl mx-auto text-center text-white text-sm">
            <p className="mb-1">
                มหาวิทยาลัยศรีปทุม  / เทคโนโลยีสารสนเทศ / สาขา : 
                <span className="font-semibold ml-1">วิทยาการคอมพิวเตอร์</span>
            </p>
            <p>
                ติดต่อ: 
                <a 
                    href="https://www.facebook.com/YakiSoba7149?locale=th_TH" // 👈 แก้ไข URL Facebook
                    target="_blank" // 👈 แนะนำให้เพิ่มเพื่อเปิดแท็บใหม่
                    rel="noopener noreferrer" // 👈 เพิ่มความปลอดภัย
                    className="underline mx-1 hover:text-indigo-200">Facebook</a> | 
                <a 
                    href="https://www.instagram.com/punkittanat/" // 👈 แก้ไข URL Instagram
                    target="_blank" // 👈 แนะนำให้เพิ่มเพื่อเปิดแท็บใหม่
                    rel="noopener noreferrer" // 👈 เพิ่มความปลอดภัย
                    className="underline mx-1 hover:text-indigo-200">Instagram</a>
            </p>
        </div>
    </footer>
);

export default Footer;
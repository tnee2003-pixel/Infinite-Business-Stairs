import React from 'react';

export default function Modal({ onClose }) {
  return (
    <div className="absolute inset-0 bg-black/80 flex items-center justify-center p-4 z-[60] pointer-events-auto">
      <div className="bg-gray-200 p-8 border-4 border-white w-full max-w-[500px] shadow-[8px_8px_0px_rgba(0,0,0,1)] text-center relative">
        {/* Retro window decorations */}
        <div className="absolute top-0 left-0 w-full h-[30px] bg-blue-900 border-b-4 border-white flex items-center px-2 text-white">
          <span>CONTACT.exe</span>
        </div>
        
        <h2 className="text-3xl text-black mt-8 mb-6 border-b-4 border-black inline-block pb-2">TREASURE UNLOCKED!</h2>
        
        <div className="text-black text-left text-sm md:text-lg space-y-4 mb-8 bg-white border-2 border-black p-4 font-mono">
          <p><strong>NAME:</strong> 최승현 (Choi Seung Hyun)</p>
          <p><strong>EMAIL:</strong> <span className="text-blue-800">tnee2003@gmail.com</span></p>
          <p><strong>PHONE:</strong> 010-3165-4796</p>
          <p><strong>INSTAGRAM:</strong> <a href="https://instagram.com/sehych" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">@sehych</a></p>
        </div>

        <button 
          onClick={onClose}
          className="bg-red-500 text-white w-full py-4 text-xl border-b-4 border-red-800 active:translate-y-1 active:border-b-0 hover:bg-red-600"
        >
          CLOSE GAME
        </button>
      </div>
    </div>
  );
}

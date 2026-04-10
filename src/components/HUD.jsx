import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function HUD({ currentStair, onJump }) {
  const levelMap = () => {
    if (currentStair >= 40) return 4;
    if (currentStair >= 30) return 3;
    if (currentStair >= 20) return 2;
    if (currentStair >= 10) return 1;
    return 0;
  };

  return (
    <div className="absolute inset-0 pointer-events-none z-50 flex flex-col justify-between p-4 md:p-8">
      <div className="flex justify-between items-start text-retro-text text-2xl md:text-4xl" style={{ textShadow: '4px 4px 0 #000' }}>
        <div>SCORE: <span className="text-retro-primary">{currentStair * 100}</span><br/><span className="text-sm md:text-xl text-gray-400">STAIRS: {currentStair}</span></div>
        <div className="text-right">LEVEL: <span className="text-retro-secondary">{levelMap()}</span></div>
      </div>
      
      {/* Mobile Controls */}
      <div className="flex justify-between p-4 md:hidden pointer-events-auto">
        <button 
          onClick={() => onJump(-1)}
          className="bg-gray-700 active:bg-gray-800 border-b-4 border-gray-900 text-white p-4 rounded-lg flex justify-center items-center shadow-lg transform active:translate-y-1 active:border-b-0 touch-none select-none"
        >
           JUMP (L)
        </button>
        <button 
          onClick={() => onJump(1)}
          className="bg-retro-primary active:bg-yellow-600 border-b-4 border-yellow-800 text-black p-4 rounded-lg flex justify-center items-center shadow-lg transform active:translate-y-1 active:border-b-0 touch-none select-none"
        >
          <ArrowUp className="w-8 h-8 mr-2" /> JUMP (R)
        </button>
      </div>
      
      {/* PC Helper Guide */}
      <div className="hidden md:block absolute bottom-8 right-8 text-white/50 animate-pulse" style={{ textShadow: '2px 2px 0 #000' }}>
        Press <span className="text-retro-primary">ArrowRight</span> or <span className="text-retro-primary">ArrowUp</span> to climb
      </div>
    </div>
  );
}

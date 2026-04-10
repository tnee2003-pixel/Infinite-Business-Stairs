import React from 'react';
import { motion } from 'framer-motion';

export default function LevelMilestones({ pathData, stepW, stepH }) {
  if (!pathData) return null;

  const renderSign = (stairIndex, title, color) => {
    if (!pathData[stairIndex]) return null;
    const pos = pathData[stairIndex];
    return (
      <div 
        key={`sign-${stairIndex}`}
        className="absolute flex flex-col items-center z-0 pointer-events-none"
        style={{
          left: pos.x + stepW/2 - 96,
          top: pos.y - 120,
        }}
      >
        <div className={`px-4 py-2 text-white border-2 border-white shadow-[2px_2px_0px_rgba(0,0,0,1)] text-center text-sm w-48`} style={{ backgroundColor: color }}>
          {title}
        </div>
        {/* Sign Pole */}
        <div className="w-2 h-[80px] bg-gray-500 border-x-2 border-gray-700"></div>
      </div>
    );
  };

  const renderTreasure = (stairIndex) => {
    if (!pathData[stairIndex]) return null;
    const pos = pathData[stairIndex];
    return (
      <motion.div 
        key={`treasure-${stairIndex}`}
        className="absolute z-20 pointer-events-none"
        style={{
          left: pos.x + stepW / 2 - 20,
          top: pos.y - 40 + 5,
        }}
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-10 h-10 bg-yellow-500 border-4 border-[#8B4513] rounded-sm flex flex-col justify-between shadow-[4px_4px_0px_rgba(0,0,0,1)]">
           <div className="h-2 border-b-2 border-[#8B4513] bg-[#A0522D]"></div>
           <div className="h-full flex items-center justify-center">
              <div className="w-3 h-3 bg-gray-300 border-2 border-gray-600 rounded-full"></div>
           </div>
        </div>
      </motion.div>
    );
  };

  return (
    <>
      {renderSign(10, "LEVEL 1: HISTORY", "#1d4ed8")}
      {renderSign(20, "LEVEL 2: EXP", "#047857")}
      {renderSign(30, "LEVEL 3: ANALYST", "#b91c1c")}
      {renderSign(40, "FINAL: PHILOSOPHY", "#a16207")}
      {renderTreasure(40)}
    </>
  );
}

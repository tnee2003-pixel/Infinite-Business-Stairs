import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Character({ currentStair, pathData, stepW, stepH, effects }) {
  const [bounce, setBounce] = useState(false);
  const [facing, setFacing] = useState(1);

  useEffect(() => {
    if (currentStair > 0 && pathData) {
      setBounce(true);
      setTimeout(() => setBounce(false), 300);

      // Facing logic => face the direction of the current step from the previous step
      const dir = pathData[currentStair].dir;
      if (dir) setFacing(dir);
      
      try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.type = 'square';
        oscillator.frequency.setValueAtTime(440 + (currentStair * 10), audioCtx.currentTime); 
        gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.1);
      } catch (e) {
        // block audio context errors
      }
    }
  }, [currentStair, pathData]);

  if (!pathData || !pathData[currentStair]) return null;

  const charW = 40;
  const charH = 60;
  
  const currentPos = pathData[currentStair];
  const targetX = currentPos.x + (stepW - charW) / 2;
  const targetY = currentPos.y - charH + 5; 

  return (
    <motion.div
      className="absolute z-30 pointer-events-none"
      initial={{ x: targetX, y: targetY }}
      animate={{ x: targetX, y: targetY, scaleX: facing }}
      transition={{ 
        x: { type: "spring", stiffness: 150, damping: 15, mass: 1 },
        y: { type: "spring", stiffness: 150, damping: 15, mass: 1 },
        scaleX: { duration: 0 }
      }}
      style={{ width: charW, height: charH }}
    >
      <div className="relative w-full h-full">
        {/* Head */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-8 flex flex-col items-center justify-center">
          <div className="w-8 h-8 rounded-sm bg-[#ffdbac] border-2 border-black flex flex-col items-center justify-center relative">
             {/* Glasses (offset if facing right, since character is 2.5D profile) */}
             <div className="absolute right-0 flex space-x-1 mt-1">
               <div className="w-3 h-2 border-2 border-black bg-white opacity-80"></div>
               <div className="w-3 h-2 border-2 border-black bg-white opacity-80"></div>
             </div>
          </div>
          {/* Hair */}
          <div className="absolute top-[-2px] left-[-2px] w-[36px] h-[10px] bg-black"></div>
        </div>
        
        {/* Body (Suit) */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 w-10 h-10 flex flex-col items-center justify-start border-2 border-black bg-[#2c3e50] relative overflow-hidden">
          {/* White shirt triangle */}
          <div className="absolute right-[2px] top-0 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[10px] border-t-white mt-0"></div>
          {/* Red Tie */}
          <div className="absolute right-[6px] top-0 w-[4px] h-[12px] bg-red-600 z-10"></div>
        </div>

        {/* Legs */}
        <motion.div 
          className="absolute top-[48px] left-[6px] w-[10px] h-[12px] bg-black"
          animate={{ y: bounce ? -10 : 0 }}
          transition={{ duration: 0.15 }}
        ></motion.div>
        <motion.div 
          className="absolute top-[48px] right-[6px] w-[10px] h-[12px] bg-black"
          animate={{ y: bounce ? -10 : 0 }}
          transition={{ duration: 0.15, delay: 0.05 }}
        ></motion.div>
      </div>

      {/* Floating Effects at Level 2 */}
      {effects && effects.length > 0 && (
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 flex space-x-2 w-max" style={{ transform: `translateX(-50%) scaleX(${facing})` }}>
          {effects.map((ef, idx) => (
            <motion.div
              key={idx}
              className="px-2 py-1 bg-yellow-400 text-black text-[10px] border-2 border-black shadow-[2px_2px_0px_rgba(0,0,0,1)]"
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 1, delay: idx * 0.2 }}
            >
              {ef}
            </motion.div>
          ))}
        </div>
      )}

      {/* Bounce text effect */}
      {bounce && currentStair > 0 && (
        <motion.div
          className="absolute -top-6 left-1/2 -translate-x-1/2 text-white text-xs whitespace-nowrap"
          style={{ textShadow: '2px 2px 0 #000', transform: `translateX(-50%) scaleX(${facing})` }}
          initial={{ y: 0, opacity: 1, scale: 0.5 }}
          animate={{ y: -30, opacity: 0, scale: 1.5 }}
          transition={{ duration: 0.4 }}
        >
          {currentStair % 10 === 0 ? "LEVEL UP!" : "JUMP!"}
        </motion.div>
      )}
    </motion.div>
  );
}

import React from 'react';

export default function Stairs({ pathData, stepW, stepH }) {
  if (!pathData) return null;
  
  return (
    <>
      {pathData.map((pos, i) => (
        <div 
          key={i}
          className="absolute z-10"
          style={{
            left: `${pos.x}px`,
            top: `${pos.y}px`,
            width: `${stepW}px`,
            height: `${stepH}px`
          }}
        >
          {/* Top surface */}
          <div className="absolute top-0 left-0 w-full h-[20px] bg-[#6b7280] border-t-4 border-[#9ca3af]"
               style={{ borderLeftWidth: pos.dir === 1 ? '4px' : '0px', borderRightWidth: pos.dir === -1 ? '4px' : '0px' }}
          ></div>
          {/* Front surface */}
          <div className="absolute top-[20px] left-0 w-full h-[40px] bg-[#4b5563] border-b-4 border-[#374151]"
               style={{ borderLeftWidth: pos.dir === -1 ? '4px' : '0px', borderRightWidth: pos.dir === 1 ? '4px' : '0px' }}
          ></div>
          
          {/* Small decoration on the side to look like a building or step depth */}
          {(i % 5 === 0) && i !== 0 && (
            <div className={`absolute top-[30px] w-[20px] h-[20px] bg-[#374151] opacity-50 ${pos.dir === 1 ? 'left-[10px]' : 'right-[10px]'}`}></div>
          )}
        </div>
      ))}
      {/* Starting Ground */}
      <div 
        className="absolute z-0 bg-[#374151] border-t-4 border-[#4b5563]"
        style={{
          left: -2000,
          top: 0,
          width: 4000,
          height: 1000
        }}
      />
    </>
  );
}

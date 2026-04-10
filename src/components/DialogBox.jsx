import React, { useState, useEffect } from 'react';

export default function DialogBox({ content, onClose }) {
  const [displayedText, setDisplayedText] = useState("");
  const fullText = content.content;

  useEffect(() => {
    let index = 0;
    setDisplayedText("");
    const interval = setInterval(() => {
      index++;
      setDisplayedText((prev) => fullText.slice(0, index));
      if (index >= fullText.length) {
        clearInterval(interval);
      }
    }, 40); 
    
    return () => clearInterval(interval);
  }, [fullText]);

  // Allow clicking to skip animation
  const skipAnimation = () => {
    setDisplayedText(fullText);
  };

  return (
    <div 
      className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[90%] max-w-[600px] bg-blue-900 border-4 border-white p-6 z-50 shadow-[8px_8px_0px_rgba(0,0,0,1)] text-white pointer-events-auto"
      onClick={skipAnimation}
    >
      <h2 className="text-xl md:text-2xl text-yellow-400 mb-4 border-b-2 border-dashed pb-2">{content.title}</h2>
      <div className="h-[140px] md:h-[180px] overflow-y-auto whitespace-pre-wrap text-[12px] md:text-lg leading-relaxed mb-4">
        {displayedText}
      </div>
      
      {content.debuff && (
        <div className="mt-2 text-red-400 animate-pulse text-sm md:text-lg font-bold">
          {content.debuff}
        </div>
      )}

      {displayedText.length >= fullText.length && (
        <div className="flex justify-end mt-4">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="bg-white text-black px-4 py-2 border-b-4 border-gray-400 active:translate-y-1 active:border-b-0 animate-pulse hover:bg-gray-200"
          >
            {content.action} ►
          </button>
        </div>
      )}
    </div>
  );
}

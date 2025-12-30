
import React, { useEffect, useState } from 'react';

interface IntroAnimationProps {
  onComplete: () => void;
}

const IntroAnimation: React.FC<IntroAnimationProps> = ({ onComplete }) => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Stage 1: Draw path (starts immediately via CSS)
    
    // Stage 2: Fill Logo (after 1s)
    const timer1 = setTimeout(() => setStage(1), 1000);
    
    // Stage 3: Fade out entire screen (after 2.5s)
    const timer2 = setTimeout(() => setStage(2), 2500);
    
    // Complete: Callback to App (after 3s)
    const timer3 = setTimeout(onComplete, 3000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onComplete]);

  return (
    <div className={`fixed inset-0 z-[100] bg-[#121214] flex flex-col items-center justify-center transition-opacity duration-700 ease-out ${stage >= 2 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <div className="relative w-32 h-32 flex items-center justify-center">
        {/* Glow Effect */}
        <div className={`absolute inset-0 bg-white/5 blur-3xl rounded-full transition-opacity duration-1000 ${stage >= 1 ? 'opacity-100' : 'opacity-0'}`} />
        
        {/* SVG Drawing */}
        <svg 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1.5" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="w-20 h-20 text-white relative z-10"
        >
          {/* Hexagon Path */}
          <path 
            d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" 
            className="animate-draw"
            style={{ 
              strokeDasharray: 100, 
              strokeDashoffset: 100 
            }} 
          />
          {/* Fill Animation */}
          <path 
            d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" 
            className={`fill-white stroke-none transition-opacity duration-700 ease-in-out ${stage >= 1 ? 'opacity-100' : 'opacity-0'}`}
          />
        </svg>
      </div>

      <div className={`mt-8 overflow-hidden transition-all duration-1000 ${stage >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <h1 className="text-2xl font-black text-white tracking-[0.5em] text-center ml-2">NEXUS</h1>
        <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest text-center mt-2">
          Enterprise Command Protocol
        </p>
      </div>
    </div>
  );
};

export default IntroAnimation;

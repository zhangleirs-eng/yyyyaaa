
import React, { useState, useEffect } from 'react';

interface TransitionLoadingProps {
  onFinish: () => void;
}

const TransitionLoading: React.FC<TransitionLoadingProps> = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 800; // ms
    const interval = 16;
    const step = 100 / (duration / interval);
    
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          onFinish();
          return 100;
        }
        return prev + step;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 bg-white z-[100] flex flex-col">
      <div 
        className="h-[2px] bg-[#07c160] transition-all duration-75 ease-linear" 
        style={{ width: `${progress}%` }}
      />
      <div className="flex-1 flex items-start justify-between px-4 pt-3">
        <svg className="w-6 h-6 text-black opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
        </svg>
        <div className="flex space-x-1">
          <div className="w-1.5 h-1.5 bg-black rounded-full opacity-30"></div>
          <div className="w-1.5 h-1.5 bg-black rounded-full opacity-30"></div>
          <div className="w-1.5 h-1.5 bg-black rounded-full opacity-30"></div>
        </div>
      </div>
    </div>
  );
};

export default TransitionLoading;

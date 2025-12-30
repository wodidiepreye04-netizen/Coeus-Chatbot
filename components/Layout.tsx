
import React from 'react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen animated-bg flex flex-col items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-md bg-white/60 backdrop-blur-3xl border border-white/40 rounded-[3rem] shadow-[0_32px_64px_-16px_rgba(45,100,116,0.15)] overflow-hidden flex flex-col min-h-[90vh] md:min-h-[850px] relative transition-all">
        {children}
      </div>
      <div className="mt-6 text-center space-y-1">
        <p className="text-[10px] text-teal-900/40 font-bold uppercase tracking-[0.2em]">
          COEUS EMOTIONAL SUPPORT • LEVEL 1
        </p>
        <p className="text-[9px] text-teal-900/20 max-w-[200px] leading-tight">
          AI generated reflections for grounding. Not a replacement for professional clinical care.
        </p>
      </div>
    </div>
  );
};

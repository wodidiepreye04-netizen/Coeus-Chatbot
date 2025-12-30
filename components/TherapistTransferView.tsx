
import React, { useState, useEffect } from 'react';

interface TherapistTransferViewProps {
  onBack: () => void;
  onExit: () => void;
}

export const TherapistTransferView: React.FC<TherapistTransferViewProps> = ({ onBack, onExit }) => {
  const [step, setStep] = useState(1);

  useEffect(() => {
    if (step === 2) {
      const timer = setTimeout(() => setStep(3), 3000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="flex flex-col h-full p-8 bg-teal-50/20">
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        {step === 1 && (
          <div className="space-y-6 message-enter">
            <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mx-auto text-teal-700 shadow-inner">
              <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-teal-900">Moving to Human Care</h2>
            <p className="text-teal-800/60 text-sm leading-relaxed max-w-[280px]">
              You've requested to speak with a licensed professional. I'll now prepare to hand off our conversation history to a human therapist who can provide clinical treatment.
            </p>
            <div className="pt-6 space-y-4">
              <button 
                onClick={() => setStep(2)}
                className="w-full py-4 bg-[#4A8694] text-white rounded-2xl font-bold shadow-lg shadow-teal-900/10"
              >
                Connect Me Now
              </button>
              <button 
                onClick={onBack}
                className="text-teal-900/30 hover:text-teal-900/60 text-xs font-bold uppercase tracking-widest"
              >
                Actually, keep chatting with AI
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 message-enter">
            <div className="relative">
              <div className="w-24 h-24 border-4 border-teal-100 border-t-teal-500 rounded-full animate-spin mx-auto"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-2 h-2 bg-teal-500 rounded-full animate-ping"></div>
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-teal-900">Matching with Specialist</h3>
              <p className="text-teal-900/40 text-xs font-bold uppercase tracking-[0.2em] animate-pulse">Syncing Conversation History...</p>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8 message-enter">
            <div className="bg-white p-6 rounded-[2.5rem] shadow-xl border border-teal-100/50">
              <div className="w-20 h-20 bg-teal-50 rounded-full mx-auto mb-4 overflow-hidden border-2 border-teal-100">
                <img 
                   src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=1974&auto=format&fit=crop" 
                   alt="Therapist" 
                   className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg font-bold text-teal-900">Therapist Available</h3>
              <p className="text-teal-800/60 text-sm mb-6">Dr. Sarah Mitchell is ready to continue your support journey.</p>
              <button 
                className="w-full py-4 bg-teal-600 text-white rounded-2xl font-bold shadow-lg"
                onClick={() => window.open('https://example.com/join-session', '_blank')}
              >
                Enter Secure Session
              </button>
            </div>
            <button 
              onClick={onExit}
              className="text-teal-900/20 hover:text-red-400 text-[10px] font-black uppercase tracking-[0.3em] transition-colors"
            >
              End All Support
            </button>
          </div>
        )}
      </div>

      <div className="mt-auto py-6 border-t border-teal-900/5 text-center">
        <p className="text-[10px] text-teal-900/30 italic">
          "AI supports. Therapists treat."
        </p>
      </div>
    </div>
  );
};

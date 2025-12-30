
import React from 'react';
import { CRISIS_RESOURCES } from '../constants';

interface EscalationViewProps {
  onBackToChat: () => void;
  onTransfer: () => void;
  onExit: () => void;
}

export const EscalationView: React.FC<EscalationViewProps> = ({ onBackToChat, onTransfer, onExit }) => {
  return (
    <div className="flex flex-col h-full p-8 text-center bg-rose-50/30">
      <div className="mt-8 mb-6">
        <div className="w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-6 text-rose-600">
          <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-rose-900 mb-2">You are not alone</h2>
        <p className="text-rose-800/70 text-sm leading-relaxed mb-4">
          I'm an AI companion and I'm limited in how I can help right now. Your safety is incredibly important.
        </p>
        
        <button 
          onClick={onTransfer}
          className="w-full py-4 bg-teal-700 hover:bg-teal-800 text-white rounded-2xl font-bold shadow-lg shadow-teal-900/10 mb-8 transition-transform active:scale-[0.98] flex items-center justify-center space-x-2"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          <span>Transfer to Live Therapist</span>
        </button>
      </div>

      <div className="space-y-4 text-left overflow-y-auto max-h-[30vh] mb-8 pr-2">
        <h3 className="text-[10px] font-black text-rose-900/40 uppercase tracking-[0.2em] px-2 mb-2">Emergency Crisis Contacts</h3>
        {CRISIS_RESOURCES.map((res, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-rose-100 shadow-sm shadow-rose-900/5">
            <h4 className="font-bold text-rose-900 text-sm mb-1">{res.name}</h4>
            <p className="text-rose-600 font-semibold text-lg">{res.contact}</p>
            <a 
              href={res.link} 
              target="_blank" 
              rel="noreferrer"
              className="mt-2 inline-block text-[11px] text-rose-900/40 hover:text-rose-900/70 underline uppercase tracking-widest font-bold"
            >
              Visit Website
            </a>
          </div>
        ))}
      </div>

      <div className="mt-auto space-y-3">
        <button 
          onClick={onBackToChat}
          className="w-full py-2 text-rose-900/30 hover:text-rose-900/60 text-[10px] font-black uppercase tracking-[0.2em]"
        >
          I'm safe now, return to AI chat
        </button>
        <button 
          onClick={onExit}
          className="w-full py-4 bg-rose-100 hover:bg-rose-200 text-rose-900 rounded-2xl font-bold transition-all"
        >
          Exit to Safety
        </button>
      </div>
    </div>
  );
};


import React from 'react';

interface HowItWorksProps {
  onBack: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onBack }) => {
  const steps = [
    {
      step: "01",
      title: "Choose Your Path",
      desc: "Stay anonymous for a quick grounding chat, or log in to keep a secure, private history of your journey."
    },
    {
      step: "02",
      title: "AI Emotional Support",
      desc: "COEUS provides Level 1 support. It listens without judgment, reflects your feelings, and offers grounding exercises."
    },
    {
      step: "03",
      title: "Human Escalation",
      desc: "If you need more than Level 1 care, COEUS can instantly bridge you to clinical professionals or crisis resources."
    },
    {
      step: "04",
      title: "Secure & Private",
      desc: "Your data is handled with clinical-grade privacy via our n8n secure gateway. We prioritize your emotional safety above all."
    }
  ];

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="px-8 pt-10 pb-6 bg-teal-50/50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-teal-100/50 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        
        <button onClick={onBack} className="text-teal-600 hover:text-teal-800 flex items-center mb-8 text-sm font-semibold relative z-10">
          <svg className="w-5 h-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Home
        </button>

        <h2 className="text-4xl font-extrabold text-teal-900 mb-2 relative z-10">How It <span className="text-teal-500">Works</span></h2>
        <p className="text-teal-800/40 text-xs font-bold uppercase tracking-[0.2em] relative z-10">The COEUS Philosophy</p>
      </div>

      <div className="flex-1 p-8 overflow-y-auto space-y-10">
        {steps.map((item, idx) => (
          <div key={idx} className="flex space-x-6 message-enter" style={{ animationDelay: `${idx * 150}ms` }}>
            <div className="text-3xl font-black text-teal-100 shrink-0">{item.step}</div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-teal-900">{item.title}</h3>
              <p className="text-sm text-teal-900/50 leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}

        <div className="p-6 bg-[#4A8694]/5 rounded-3xl border border-[#4A8694]/10 mt-10">
          <p className="text-[11px] text-[#4A8694] font-bold text-center italic">
            "We believe in a world where AI holds space, and humans treat trauma."
          </p>
        </div>
      </div>

      <div className="p-8 border-t border-teal-50">
        <button 
          onClick={onBack}
          className="w-full py-5 bg-teal-600 text-white rounded-3xl font-bold shadow-xl shadow-teal-600/20 transition-all active:scale-95"
        >
          I Understand
        </button>
      </div>
    </div>
  );
};

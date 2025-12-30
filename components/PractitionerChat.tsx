
import React, { useState, useRef, useEffect } from 'react';
import { Message, SubjectSession } from '../types';

interface PractitionerChatProps {
  session: SubjectSession;
  onBack: () => void;
  onLogout: () => void;
}

export const PractitionerChat: React.FC<PractitionerChatProps> = ({ session, onBack, onLogout }) => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'user', text: session.lastMessage, timestamp: new Date(Date.now() - 60000) }
  ]);
  const [inputValue, setInputValue] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newMsg: Message = {
      id: Date.now().toString(),
      role: 'therapist',
      text: inputValue.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMsg]);
    setInputValue('');

    // Simulate subject typing back after 2s
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'user',
        text: "Thank you, I'm trying to follow the breathing steps we discussed.",
        timestamp: new Date()
      }]);
    }, 2000);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Session Header */}
      <div className="px-6 py-4 bg-white border-b border-slate-200 flex items-center justify-between sticky top-0 z-10 shadow-sm">
        <div className="flex items-center space-x-3">
          <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-bold text-slate-800">{session.subjectName}</h3>
              {session.status === 'escalated' && <span className="w-2 h-2 bg-rose-500 rounded-full animate-ping"></span>}
            </div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Direct Session Support</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="hidden sm:block text-right">
            <p className="text-[9px] font-black text-teal-600 uppercase">Secure Link</p>
            <p className="text-[9px] text-slate-300 font-mono tracking-tighter">SID: {session.id.padStart(6, '0')}</p>
          </div>
          <button onClick={onLogout} className="p-2 text-slate-300 hover:text-red-400 transition-colors">
             <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
             </svg>
          </button>
        </div>
      </div>

      {/* Warning Banner for Clinicians */}
      <div className="bg-slate-800 text-white/60 px-6 py-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-center">
        Human-to-Human Protocol Active • Session Recorded for Safety
      </div>

      {/* Chat Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#F8FAFC]"
      >
        <div className="text-center py-4">
          <span className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.3em]">Session Started {session.time}</span>
        </div>

        {messages.map((m) => (
          <div 
            key={m.id}
            className={`flex flex-col ${m.role === 'therapist' ? 'items-end' : 'items-start'}`}
          >
            <div className={`max-w-[85%] px-5 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
              m.role === 'therapist' 
                ? 'bg-slate-700 text-white rounded-tr-none' 
                : 'bg-white text-slate-800 rounded-tl-none border border-slate-200'
            }`}>
              {m.text}
            </div>
            <span className="mt-1.5 text-[9px] text-slate-400 font-bold uppercase tracking-widest px-1">
              {m.role === 'therapist' ? 'Clinician' : 'Subject'} • {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        ))}
      </div>

      {/* Practitioner Input Area */}
      <div className="p-6 bg-white border-t border-slate-200">
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type your response to the subject..."
              className="w-full pl-6 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-200 text-slate-800 placeholder:text-slate-400 text-sm transition-all"
            />
          </div>
          <button 
            onClick={handleSend}
            disabled={!inputValue.trim()}
            className={`p-4 rounded-xl shadow-lg transition-all ${
              inputValue.trim() ? 'bg-teal-600 text-white scale-100 shadow-teal-900/10' : 'bg-slate-100 text-slate-300 scale-95 cursor-not-allowed'
            }`}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

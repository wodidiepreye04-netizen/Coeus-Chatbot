
import React, { useState, useRef, useEffect } from 'react';
import { Message, UserProfile } from '../types';
import { CRISIS_KEYWORDS } from '../constants';
import { generateCoeusResponse } from '../services/geminiService';

interface ChatInterfaceProps {
  user: UserProfile;
  onEscalate: () => void;
  onTransfer: () => void;
  onLogout: () => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ user, onEscalate, onTransfer, onLogout }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Initial Greeting
  useEffect(() => {
    const timer = setTimeout(() => {
      const greeting = `Hi ${user.name === 'GUEST' ? 'there' : user.name}, I'm COEUS. I've been waiting for you. Take a deep breath... what's weighing on your mind today?`;
      setMessages([{
        id: 'init',
        role: 'model',
        text: greeting,
        timestamp: new Date()
      }]);
    }, 500);
    return () => clearTimeout(timer);
  }, [user]);

  // Auto Scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isTyping]);

  const checkForCrisis = (text: string) => {
    const cleanText = text.toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, "");
    return CRISIS_KEYWORDS.some(keyword => {
      const cleanKeyword = keyword.toLowerCase();
      return cleanText.includes(cleanKeyword);
    });
  };

  const handleSend = async () => {
    const userText = inputValue.trim();
    if (!userText || isTyping) return;

    // IMMEDIATE REDIRECTION CHECK
    if (checkForCrisis(userText)) {
      setInputValue(''); // Clear input
      onEscalate();      // Redirect immediately
      return;
    }

    setInputValue('');

    const newUserMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: userText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newUserMsg]);
    setIsTyping(true);

    const history = messages.concat(newUserMsg).map(m => ({
      role: m.role as 'user' | 'model',
      parts: [{ text: m.text }]
    }));

    const responseText = await generateCoeusResponse(history);
    
    setIsTyping(false);
    setMessages(prev => [...prev, {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: responseText || "I'm listening closely. Tell me more about that feeling.",
      timestamp: new Date()
    }]);
  };

  return (
    <div className="flex flex-col h-full bg-transparent">
      {/* Dynamic Header */}
      <div className="px-6 py-5 border-b border-teal-100/20 flex items-center justify-between bg-white/40 backdrop-blur-xl sticky top-0 z-10">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-[#4A8694] flex items-center justify-center shadow-lg shadow-teal-900/10 presence-glow">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-teal-400 border-2 border-white rounded-full"></div>
          </div>
          <div>
            <h3 className="font-black text-[#2E6E7E] text-[10px] uppercase tracking-[0.2em]">Coeus Presence</h3>
            <div className="flex items-center space-x-1.5">
              <span className="text-[11px] text-teal-600 font-bold opacity-70">Holding space for you</span>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button 
            onClick={onTransfer}
            className="p-2 text-[#4A8694] hover:bg-teal-50 rounded-full transition-all group relative"
            title="Request Therapist"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="absolute -bottom-8 right-0 bg-teal-900 text-white text-[9px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none font-bold">TALK TO THERAPIST</span>
          </button>
          <button onClick={onLogout} className="p-2 text-teal-900/20 hover:text-red-400 hover:bg-red-50 rounded-full transition-all">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      </div>

      {/* Safety Prompt */}
      <div className="bg-[#4A8694]/5 px-6 py-2 border-b border-[#4A8694]/10">
        <p className="text-[9px] text-[#4A8694]/60 font-bold text-center uppercase tracking-widest leading-none">
          Gentle Support • Not a Crisis Service
        </p>
      </div>

      {/* Messages area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-8 scroll-smooth"
      >
        {messages.length === 0 && !isTyping && (
           <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-20">
             <div className="w-12 h-12 rounded-full border-2 border-dashed border-teal-900"></div>
             <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-900">Silence is okay too.</p>
           </div>
        )}
        
        {messages.map((m) => (
          <div 
            key={m.id}
            className={`flex flex-col message-enter ${m.role === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div 
              className={`max-w-[88%] px-6 py-4 rounded-[2rem] text-sm leading-relaxed shadow-sm transition-all ${
                m.role === 'user' 
                  ? 'bg-[#4A8694] text-white rounded-tr-none shadow-[0_8px_24px_-8px_rgba(74,134,148,0.4)]' 
                  : 'bg-white/80 backdrop-blur-md text-teal-900 rounded-tl-none border border-white'
              }`}
            >
              {m.text}
            </div>
            <span className="mt-2 text-[9px] text-teal-900/30 font-bold uppercase tracking-widest px-2">
              {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex items-center space-x-3 px-2">
            <div className="flex space-x-1">
              <div className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: '200ms' }}></div>
              <div className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: '400ms' }}></div>
            </div>
            <span className="text-[10px] text-teal-500 font-bold uppercase tracking-widest opacity-60">Attending...</span>
          </div>
        )}
      </div>

      {/* Input area */}
      <div className="p-6 bg-white/40 backdrop-blur-2xl border-t border-white/40">
        <div className="relative group">
          <textarea
            rows={1}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="What's on your mind?..."
            className="w-full pl-8 pr-16 py-5 bg-white/80 border border-white rounded-[2.5rem] focus:outline-none focus:ring-4 focus:ring-teal-100/50 text-teal-900 placeholder:text-teal-900/20 text-sm resize-none shadow-xl shadow-teal-900/5 transition-all"
          />
          <button 
            onClick={handleSend}
            disabled={!inputValue.trim() || isTyping}
            className={`absolute right-3 top-1/2 -translate-y-1/2 p-3.5 rounded-full transition-all duration-500 ${
              inputValue.trim() 
                ? 'bg-[#4A8694] text-white scale-100 shadow-lg rotate-0' 
                : 'bg-teal-50 text-teal-200 scale-75 opacity-0 pointer-events-none rotate-45'
            }`}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

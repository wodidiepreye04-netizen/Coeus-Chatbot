
import React from 'react';
import { UserRole, AppView } from '../types';
import { ASSETS } from '../constants';

interface LandingPageProps {
  onNavigate: (view: AppView, role?: UserRole) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col h-full bg-[#F0FDF4]/30 overflow-y-auto overflow-x-hidden relative">
      {/* 1. Navbar (Minimal) */}
      <nav className="flex items-center justify-between px-6 py-6 sticky top-0 z-20 bg-[#F0FDF4]/50 backdrop-blur-md">
        <div className="flex items-center space-x-1.5">
          <div className="w-5 h-5 bg-teal-500 rounded-sm transform rotate-45 flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
          <span className="font-bold text-teal-900 tracking-tight text-lg">coeus</span>
        </div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => onNavigate(AppView.AUTH, UserRole.CUSTOMER)}
            className="text-[11px] font-bold text-teal-800 uppercase tracking-widest hover:opacity-70"
          >
            Login
          </button>
          <button 
            onClick={() => onNavigate(AppView.AUTH, UserRole.CUSTOMER)}
            className="px-4 py-2 bg-teal-500 text-white text-[11px] font-bold uppercase tracking-widest rounded-full shadow-lg shadow-teal-500/20 active:scale-95 transition-all"
          >
            Sign up
          </button>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <section className="px-8 pt-6 pb-12 flex flex-col relative">
        <div className="z-10">
          <h1 className="text-4xl font-extrabold text-teal-900 leading-[1.1] mb-4">
            Mental <span className="text-teal-500">Health</span> Care <span className="block italic font-medium opacity-80">online</span>
          </h1>
          <p className="text-teal-900/50 text-xs leading-relaxed max-w-[280px] mb-8">
            Empathetic listening and grounding reflections for teens and young adults. 
            AI supports, therapists treat.
          </p>
          <div className="flex space-x-3 mb-10">
            <button 
              onClick={() => onNavigate(AppView.BOOKING)}
              className="px-6 py-3.5 bg-teal-600 text-white rounded-xl text-xs font-bold shadow-xl shadow-teal-600/20 active:scale-95 transition-all"
            >
              Book It Now
            </button>
            <button 
              onClick={() => onNavigate(AppView.HOW_IT_WORKS)}
              className="px-6 py-3.5 bg-white text-teal-600 border border-teal-100 rounded-xl text-xs font-bold shadow-sm active:scale-95 transition-all flex items-center space-x-2"
            >
              <div className="w-4 h-4 rounded-full border border-teal-200 flex items-center justify-center">
                <div className="w-0 h-0 border-t-[3px] border-t-transparent border-l-[5px] border-l-teal-400 border-b-[3px] border-b-transparent ml-0.5"></div>
              </div>
              <span>How It Works</span>
            </button>
          </div>
        </div>

        {/* Doctor Image & Stats Cards */}
        <div className="relative mt-4 flex justify-center">
          <div className="relative w-64 h-64">
            {/* Background circle decoration */}
            <div className="absolute inset-4 rounded-full border-[10px] border-teal-400/10"></div>
            <div className="absolute inset-0 rounded-full border-2 border-teal-400/30 animate-pulse"></div>
            
            {/* Main Image */}
            <div className="absolute inset-2 rounded-full overflow-hidden border-4 border-white shadow-2xl">
              <img 
                src={ASSETS.DOCTOR_FACE} 
                alt="Mental Health Practitioner" 
                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
              />
            </div>

            {/* Floaties matching the image */}
            <div className="absolute -top-2 right-4 w-10 h-10 bg-teal-500 rounded-xl shadow-lg flex items-center justify-center transform rotate-12 animate-bounce">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            
            <div className="absolute top-12 -left-2 w-8 h-8 bg-white rounded-lg shadow-md flex items-center justify-center transform -rotate-12 border border-teal-50">
              <div className="w-3 h-3 bg-teal-200 rounded-full"></div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="absolute bottom-[-20px] left-0 right-0 flex justify-center space-x-3 px-4">
            <div className="bg-white px-4 py-3 rounded-2xl shadow-xl shadow-teal-900/5 border border-teal-50 flex flex-col items-center min-w-[110px]">
              <span className="text-teal-600 font-extrabold text-lg">98,20%</span>
              <span className="text-[9px] text-teal-900/30 font-black uppercase tracking-tighter">Positive Feedback</span>
            </div>
            <div className="bg-white px-4 py-3 rounded-2xl shadow-xl shadow-teal-900/5 border border-teal-50 flex flex-col items-center min-w-[110px]">
              <span className="text-teal-600 font-extrabold text-lg">12+</span>
              <span className="text-[9px] text-teal-900/30 font-black uppercase tracking-tighter">Years Experience</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why Choose Us? Section */}
      <section className="px-8 mt-16 pb-12">
        <h2 className="text-2xl font-extrabold text-teal-900 mb-6">Why <span className="text-teal-500">Choose</span> Us?</h2>
        <div className="space-y-4">
          {[
            { 
              title: "Confidential", 
              desc: "Allows you to get secure and private online support via your smartphone.", 
              icon: <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /> 
            },
            { 
              title: "Comfortable To Use", 
              desc: "No need to make an appointment or travel. Grounding support is here 24/7.", 
              icon: <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /> 
            },
            { 
              title: "Flexible", 
              desc: "Talk at your own pace. Anonymous or authenticated paths available.", 
              icon: <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /> 
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-5 rounded-[2rem] border border-teal-50 shadow-sm flex items-start space-x-4">
              <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center shrink-0 text-teal-500">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {item.icon}
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-teal-900 text-sm mb-1">{item.title}</h4>
                <p className="text-[11px] text-teal-900/40 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Footer Help Prompt */}
      <section className="mx-8 mb-12 p-8 bg-teal-100/40 rounded-[3rem] text-center">
        <h3 className="text-xl font-bold text-teal-900 mb-1">Hi! How can we <span className="text-teal-600">help</span> you?</h3>
        <p className="text-[10px] text-teal-900/40 font-bold uppercase tracking-widest mb-6">Ask COEUS anything or start a chat</p>
        <div className="relative">
          <input 
            type="text" 
            placeholder="Type your message..."
            onFocus={() => onNavigate(AppView.CHAT, UserRole.GUEST)}
            className="w-full py-4 px-6 rounded-full bg-white border border-teal-50 text-sm text-teal-900 shadow-xl shadow-teal-900/5 focus:outline-none"
          />
          <button 
            onClick={() => onNavigate(AppView.CHAT, UserRole.GUEST)}
            className="absolute right-2 top-2 bottom-2 px-5 bg-teal-500 text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg"
          >
            Send
          </button>
        </div>
      </section>

      {/* Admin Path (Subtle) */}
      <div className="pb-10 text-center">
        <button 
          onClick={() => onNavigate(AppView.AUTH, UserRole.ADMIN)}
          className="text-[9px] text-teal-900/10 hover:text-teal-900/30 font-black uppercase tracking-[0.4em] transition-all"
        >
          Practitioner Portal
        </button>
      </div>
    </div>
  );
};

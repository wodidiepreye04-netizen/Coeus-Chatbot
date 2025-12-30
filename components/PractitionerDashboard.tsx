
import React from 'react';
import { SubjectSession } from '../types';

interface PractitionerDashboardProps {
  onSelectSession: (session: SubjectSession) => void;
  onLogout: () => void;
}

const MOCK_SESSIONS: SubjectSession[] = [
  { id: '1', subjectName: 'Anonymous Fox', status: 'escalated', lastMessage: 'I really need to talk to someone right now...', time: '2m ago', isAnonymous: true },
  { id: '2', subjectName: 'Jordan Smith', status: 'waiting', lastMessage: 'Can we discuss the grounding exercises?', time: '15m ago', isAnonymous: false },
  { id: '3', subjectName: 'Anonymous Owl', status: 'active', lastMessage: 'Thank you for listening.', time: '1h ago', isAnonymous: true },
];

export const PractitionerDashboard: React.FC<PractitionerDashboardProps> = ({ onSelectSession, onLogout }) => {
  return (
    <div className="flex flex-col h-full bg-[#F1F5F9]">
      {/* Professional Header */}
      <div className="px-8 py-6 bg-white border-b border-slate-200 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Practitioner Portal</h2>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Clinical Oversight Dashboard</p>
        </div>
        <button onClick={onLogout} className="text-slate-400 hover:text-red-500 transition-colors">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </button>
      </div>

      <div className="flex-1 p-6 space-y-6 overflow-y-auto">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em]">Active Sessions</h3>
          <span className="bg-teal-100 text-teal-700 text-[10px] px-2 py-0.5 rounded-full font-bold">{MOCK_SESSIONS.length} Online</span>
        </div>

        <div className="grid gap-4">
          {MOCK_SESSIONS.map((session) => (
            <button
              key={session.id}
              onClick={() => onSelectSession(session)}
              className="w-full text-left bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-teal-200 transition-all group flex items-start space-x-4"
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                session.status === 'escalated' ? 'bg-rose-100 text-rose-600' : 'bg-slate-100 text-slate-600'
              }`}>
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-bold text-slate-800 truncate">{session.subjectName}</h4>
                  <span className="text-[10px] text-slate-400 font-medium">{session.time}</span>
                </div>
                <p className="text-xs text-slate-500 line-clamp-1 italic mb-2">"{session.lastMessage}"</p>
                
                <div className="flex items-center space-x-2">
                  {session.status === 'escalated' && (
                    <span className="px-2 py-0.5 bg-rose-500 text-white text-[9px] font-bold rounded-full uppercase tracking-tighter animate-pulse">Critical Escalation</span>
                  )}
                  {session.isAnonymous && (
                    <span className="px-2 py-0.5 bg-slate-100 text-slate-400 text-[9px] font-bold rounded-full uppercase tracking-tighter">Anonymous Mode</span>
                  )}
                </div>
              </div>

              <div className="self-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-8 h-8 rounded-full bg-teal-500 text-white flex items-center justify-center shadow-lg">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 bg-white border-t border-slate-200">
        <div className="flex items-center justify-center space-x-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
          <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse"></div>
          <span>Clinical Network Online</span>
        </div>
      </div>
    </div>
  );
};

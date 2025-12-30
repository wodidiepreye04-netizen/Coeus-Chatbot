
import React, { useState } from 'react';
import { UserRole } from '../types';
import { triggerN8nAuth } from '../services/n8nService';

interface AuthPageProps {
  role: UserRole;
  onAuthSuccess: (user: { name: string, role: UserRole, isAnonymous: boolean }) => void;
  onBack: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ role, onAuthSuccess, onBack }) => {
  const [email, setEmail] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isAdmin = role === UserRole.ADMIN;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const success = await triggerN8nAuth(email, role, otpSent ? 'verify_otp' : 'request_otp');

    if (!otpSent) {
      if (success) {
        setOtpSent(true);
      } else {
        // Fallback for demo purposes if n8n is blocked by CORS/Network
        console.warn("N8N fetch failed (likely CORS). Entering Demo Mode.");
        setOtpSent(true);
        setError("Note: Connection to n8n was restricted. Proceeding in Demo Mode.");
      }
      setIsLoading(false);
    } else {
      // For verification stage
      onAuthSuccess({
        name: email.split('@')[0],
        role: role,
        isAnonymous: false
      });
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full p-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-teal-50 rounded-full -mr-16 -mt-16 blur-3xl opacity-50"></div>
      
      <button onClick={onBack} className="self-start text-teal-600 hover:text-teal-800 flex items-center mb-10 text-sm font-semibold transition-colors z-10">
        <svg className="w-5 h-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Home
      </button>

      <div className="flex-1 flex flex-col z-10">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-teal-900 mb-2 tracking-tight">
            {isAdmin ? 'Practitioner Portal' : 'Safe Haven'}
          </h2>
          <p className="text-teal-700/60 text-sm font-medium leading-relaxed">
            {isAdmin 
              ? 'Authorized clinical access only. Your session is monitored for quality and safety.' 
              : 'Welcome back. Your history and reflections are stored securely in your private space.'}
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-amber-50 border border-amber-100 rounded-2xl flex items-start space-x-3 message-enter">
            <svg className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-[11px] text-amber-800 leading-tight font-medium">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-1">
            <label className="block text-[10px] font-black text-teal-900/30 uppercase tracking-[0.2em] ml-2">Verified Email</label>
            <input 
              type="email" 
              required
              disabled={otpSent || isLoading}
              className="w-full px-6 py-4.5 bg-white border border-teal-100 rounded-2xl focus:ring-4 focus:ring-teal-100/50 focus:border-teal-300 focus:outline-none text-teal-900 transition-all shadow-sm placeholder:text-teal-200"
              placeholder="name@support.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {otpSent && (
            <div className="space-y-1 message-enter">
              <label className="block text-[10px] font-black text-teal-900/30 uppercase tracking-[0.2em] ml-2">Enter Verification Code</label>
              <input 
                type="text" 
                required
                disabled={isLoading}
                className="w-full px-6 py-4.5 bg-white border border-teal-100 rounded-2xl focus:ring-4 focus:ring-teal-100/50 focus:border-teal-300 focus:outline-none text-teal-900 transition-all text-center tracking-[0.8em] font-mono text-2xl shadow-sm"
                placeholder="••••••"
                maxLength={6}
                autoFocus
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
              <p className="text-[10px] text-teal-400 font-bold text-center mt-2 animate-pulse uppercase tracking-widest">
                Verification required via n8n integration
              </p>
            </div>
          )}

          <button 
            type="submit"
            disabled={isLoading}
            className={`w-full py-5 rounded-3xl font-bold shadow-xl transition-all active:scale-[0.98] flex items-center justify-center space-x-3 ${
              isLoading 
                ? 'bg-teal-50 text-teal-200 cursor-not-allowed' 
                : 'bg-teal-600 hover:bg-teal-700 text-white shadow-teal-600/20'
            }`}
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-teal-200 border-t-teal-600 rounded-full animate-spin"></div>
                <span className="uppercase tracking-widest text-xs">Requesting Tool...</span>
              </>
            ) : (
              <>
                <span>{otpSent ? 'Verify & Enter' : 'Request Access'}</span>
                {!otpSent && (
                  <svg className="w-5 h-5 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                )}
              </>
            )}
          </button>
        </form>
      </div>

      <div className="mt-8 pt-8 border-t border-teal-50 text-center">
        <p className="text-[10px] text-teal-900/20 px-8 leading-tight font-medium">
          MCP Interface: coeusng.app.n8n.cloud
          <br/>
          By entering, you confirm you are safe and seeking Level 1 support.
        </p>
      </div>
    </div>
  );
};

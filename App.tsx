
import React, { useState } from 'react';
import { UserRole, AppView, UserProfile, SubjectSession } from './types';
import { Layout } from './components/Layout';
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';
import { ChatInterface } from './components/ChatInterface';
import { EscalationView } from './components/EscalationView';
import { TherapistTransferView } from './components/TherapistTransferView';
import { PractitionerDashboard } from './components/PractitionerDashboard';
import { PractitionerChat } from './components/PractitionerChat';
import { BookingPage } from './components/BookingPage';
import { HowItWorks } from './components/HowItWorks';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.LANDING);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [authRole, setAuthRole] = useState<UserRole>(UserRole.CUSTOMER);
  const [activeSession, setActiveSession] = useState<SubjectSession | null>(null);

  const handleNavigation = (nextView: AppView, role?: UserRole) => {
    if (role !== undefined) setAuthRole(role);
    
    if (nextView === AppView.CHAT && role === UserRole.GUEST) {
      setUser({ name: 'GUEST', role: UserRole.GUEST, isAnonymous: true });
    }
    
    setView(nextView);
  };

  const handleAuthSuccess = (profile: UserProfile) => {
    setUser(profile);
    if (profile.role === UserRole.ADMIN) {
      setView(AppView.PRACTITIONER_DASHBOARD);
    } else {
      setView(AppView.CHAT);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setActiveSession(null);
    setView(AppView.LANDING);
  };

  const renderView = () => {
    switch (view) {
      case AppView.LANDING:
        return <LandingPage onNavigate={handleNavigation} />;
      
      case AppView.AUTH:
        return (
          <AuthPage 
            role={authRole} 
            onAuthSuccess={handleAuthSuccess} 
            onBack={() => setView(AppView.LANDING)} 
          />
        );
      
      case AppView.CHAT:
        if (!user) return <LandingPage onNavigate={handleNavigation} />;
        return (
          <ChatInterface 
            user={user} 
            onEscalate={() => setView(AppView.ESCALATION)} 
            onTransfer={() => setView(AppView.THERAPIST_TRANSFER)}
            onLogout={handleLogout}
          />
        );
      
      case AppView.ESCALATION:
        return (
          <EscalationView 
            onBackToChat={() => setView(AppView.CHAT)} 
            onTransfer={() => setView(AppView.THERAPIST_TRANSFER)}
            onExit={handleLogout} 
          />
        );

      case AppView.THERAPIST_TRANSFER:
        return (
          <TherapistTransferView 
            onBack={() => setView(AppView.CHAT)}
            onExit={handleLogout}
          />
        );

      case AppView.PRACTITIONER_DASHBOARD:
        return (
          <PractitionerDashboard 
            onSelectSession={(session) => {
              setActiveSession(session);
              setView(AppView.PRACTITIONER_CHAT);
            }}
            onLogout={handleLogout}
          />
        );

      case AppView.PRACTITIONER_CHAT:
        if (!activeSession) return <PractitionerDashboard onSelectSession={setActiveSession} onLogout={handleLogout} />;
        return (
          <PractitionerChat 
            session={activeSession}
            onBack={() => setView(AppView.PRACTITIONER_DASHBOARD)}
            onLogout={handleLogout}
          />
        );

      case AppView.BOOKING:
        return <BookingPage onBack={() => setView(AppView.LANDING)} onConfirm={() => setView(AppView.LANDING)} />;

      case AppView.HOW_IT_WORKS:
        return <HowItWorks onBack={() => setView(AppView.LANDING)} />;

      default:
        return <LandingPage onNavigate={handleNavigation} />;
    }
  };

  return (
    <Layout>
      {renderView()}
    </Layout>
  );
};

export default App;

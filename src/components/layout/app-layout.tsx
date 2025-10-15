'use client';
import { useState } from 'react';
import { Home, BarChart, Settings, User } from 'lucide-react';
import Chatbot from '../chatbot/chatbot';
import VoiceAssistant from '../voice-assistant/voice-assistant';
import DashboardPage from '../dashboard/page-client';
import AnalyticsPage from '../analytics/page-client';
import SettingsPage from '../settings/page-client';
import AuthPage from '../auth/page-client';
import { Logo } from '../icons';
import { cn } from '@/lib/utils';
import { useUser } from '@/firebase';

type Screen = 'dashboard' | 'analytics' | 'settings' | 'auth';

export default function AppLayout() {
  const [activeScreen, setActiveScreen] = useState<Screen>('dashboard');
  const { user, isUserLoading } = useUser();

  const renderContent = () => {
    switch (activeScreen) {
      case 'dashboard':
        return <DashboardPage />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'settings':
        return <SettingsPage />;
      case 'auth':
        return <AuthPage />;
      default:
        return <DashboardPage />;
    }
  };
  
  const handleNavClick = (screen: Screen) => {
    setActiveScreen(screen);
  };


  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 backdrop-blur-sm px-4 lg:px-6">
        <Logo />
        <div className="flex items-center gap-4">
          <button onClick={() => handleNavClick('auth')} className="flex items-center gap-2">
             <User className="h-6 w-6 text-gray-600" />
             <span className="text-sm font-medium hidden sm:inline">
                {isUserLoading ? '...' : user ? 'My Account' : 'Login'}
             </span>
          </button>
        </div>
      </header>

      <main className="flex-1 p-4 lg:p-6">
        {renderContent()}
      </main>

      <nav className="sticky bottom-0 flex justify-around border-t bg-background/95 py-2">
        <button 
          onClick={() => setActiveScreen('dashboard')}
          className={cn("flex flex-col items-center w-20", activeScreen === 'dashboard' ? 'text-primary' : 'text-gray-500')}
        >
          <Home />
          <span className="text-xs">Home</span>
        </button>
        <button 
          onClick={() => setActiveScreen('analytics')}
          className={cn("flex flex-col items-center w-20", activeScreen === 'analytics' ? 'text-primary' : 'text-gray-500')}
        >
          <BarChart />
          <span className="text-xs">Analytics</span>
        </button>
        <button 
          onClick={() => setActiveScreen('settings')}
          className={cn("flex flex-col items-center w-20", activeScreen === 'settings' ? 'text-primary' : 'text-gray-500')}
        >
          <Settings />
          <span className="text-xs">Settings</span>
        </button>
      </nav>

      <Chatbot />
      <VoiceAssistant />
    </div>
  );
}

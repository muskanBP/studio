'use client';
import { Home, BarChart, Settings, User } from 'lucide-react';
import Chatbot from '../chatbot/chatbot';
import VoiceAssistant from '../voice-assistant/voice-assistant';
import PageClient from '../dashboard/page-client';
import { Logo } from '../icons';

export default function AppLayout() {

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 backdrop-blur-sm px-4 lg:px-6">
        <Logo />
        <div className="flex items-center gap-4">
          <User className="h-6 w-6 text-gray-600" />
        </div>
      </header>

      <main className="flex-1 p-4 lg:p-6">
        <PageClient />
      </main>

      <nav className="sticky bottom-0 flex justify-around border-t bg-background/95 py-2">
        <button className="flex flex-col items-center text-primary">
          <Home />
          <span className="text-xs">Home</span>
        </button>
        <button className="flex flex-col items-center text-gray-500">
          <BarChart />
          <span className="text-xs">Analytics</span>
        </button>
        <button className="flex flex-col items-center text-gray-500">
          <Settings />
          <span className="text-xs">Settings</span>
        </button>
      </nav>

      <Chatbot />
      <VoiceAssistant />
    </div>
  );
}

'use client';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Palette, Sun, Moon } from 'lucide-react';

type Theme = 'green' | 'blue' | 'dark';

export default function SettingsPage() {
  const [currentTheme, setCurrentTheme] = useState<Theme>('green');

  useEffect(() => {
    const savedTheme = localStorage.getItem('app-theme') as Theme | null;
    if (savedTheme) {
      applyTheme(savedTheme);
    }
  }, []);
  
  const applyTheme = (theme: Theme) => {
    const root = window.document.documentElement;
    root.classList.remove('dark', 'light');
    
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
       root.classList.add('light');
    }
    
    root.setAttribute('data-theme', theme);
    localStorage.setItem('app-theme', theme);
    setCurrentTheme(theme);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-headline">Settings</h1>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Palette className="text-primary" />
            App Theme
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row gap-4">
          <Button 
            onClick={() => applyTheme('green')} 
            variant={currentTheme === 'green' ? 'default' : 'outline'}
            className="w-full sm:w-auto"
          >
            <span className="w-4 h-4 rounded-full bg-[#1B5E20] mr-2 border"></span>
            Green
          </Button>
          <Button 
            onClick={() => applyTheme('blue')} 
            variant={currentTheme === 'blue' ? 'default' : 'outline'}
            className="w-full sm:w-auto"
          >
             <span className="w-4 h-4 rounded-full bg-[#0277BD] mr-2 border"></span>
            Blue
          </Button>
          <Button 
            onClick={() => applyTheme('dark')} 
            variant={currentTheme === 'dark' ? 'default' : 'outline'}
            className="w-full sm:w-auto"
          >
            <Moon className="w-4 h-4 mr-2"/>
            Dark Mode
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

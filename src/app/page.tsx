
'use client';

import React, { useState } from 'react';
import { Header } from '@/components/header';
import { ImageSolver } from '@/components/image-solver';
import { AlgorithmGuide } from '@/components/algorithm-guide';
import { SpeedTimer } from '@/components/speed-timer';
import { Button } from '@/components/ui/button';
import { Wand2, BookOpen, Timer, Settings, List, Users } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { SettingsPage } from '@/components/settings-page';
import { NotationGuide } from '@/components/notation-guide';
import { Community } from '@/components/community';

export default function Home() {
  const [activeView, setActiveView] = useState('solver');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isNotationOpen, setIsNotationOpen] = useState(false);
  const [isCommunityOpen, setIsCommunityOpen] = useState(false);

  const renderActiveView = () => {
    switch (activeView) {
      case 'solver':
        return <ImageSolver />;
      case 'guide':
        return <AlgorithmGuide />;
      case 'timer':
        return <SpeedTimer />;
      default:
        return <ImageSolver />;
    }
  };

  const navItems = [
    { id: 'solver', label: 'AI Solver', icon: Wand2, action: () => setActiveView('solver') },
    { id: 'guide', label: 'Algorithm Guide', icon: BookOpen, action: () => setActiveView('guide') },
    { id: 'timer', label: 'Speed Timer', icon: Timer, action: () => setActiveView('timer') },
  ];
  
  const resourceItems = [
      { id: 'notation', label: 'Notation', icon: List, action: () => setIsNotationOpen(true) },
      { id: 'community', label: 'Community', icon: Users, action: () => setIsCommunityOpen(true) },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      <Dialog open={isSettingsOpen} onOpenChange={setIsSettingsOpen}>
          <DialogContent className="max-w-xl">
            <DialogHeader>
              <DialogTitle>Settings</DialogTitle>
              <DialogDescription>Customize your experience.</DialogDescription>
            </DialogHeader>
            <SettingsPage />
          </DialogContent>
      </Dialog>
       <Dialog open={isNotationOpen} onOpenChange={setIsNotationOpen}>
          <DialogContent className="max-w-2xl">
              <DialogHeader>
                  <DialogTitle>Move Notation Reference</DialogTitle>
                  <DialogDescription>The language of cubing. Understand the moves to master the algorithms.</DialogDescription>
              </DialogHeader>
              <NotationGuide />
          </DialogContent>
       </Dialog>
        <Dialog open={isCommunityOpen} onOpenChange={setIsCommunityOpen}>
           <DialogContent>
               <DialogHeader>
                   <DialogTitle>Community Resources</DialogTitle>
                   <DialogDescription>
                       Connect with other cubers, share tips, and compete!
                   </DialogDescription>
               </DialogHeader>
               <Community />
           </DialogContent>
       </Dialog>
      
      <Header 
        onSettingsClick={() => setIsSettingsOpen(true)}
      />
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 md:p-8">
        {renderActiveView()}
      </main>

      {/* Mobile Bottom Nav */}
      <footer className="sticky bottom-0 z-50 md:hidden">
        <nav className="flex justify-around items-center bg-card/80 backdrop-blur-sm border-t h-16">
          {[...navItems, ...resourceItems].map((item) => (
            <Button
              key={item.id}
              variant={activeView === item.id ? 'secondary' : 'ghost'}
              className={`flex flex-col items-center justify-center h-full w-full rounded-none transition-colors duration-200 ${
                activeView === item.id ? 'text-primary' : 'text-muted-foreground'
              }`}
              onClick={item.action}
            >
              <item.icon className="h-6 w-6" />
              <span className="text-xs mt-1">{item.label}</span>
            </Button>
          ))}
        </nav>
      </footer>
       {/* Desktop Footer Nav */}
       <footer className="hidden md:flex justify-center items-center py-4">
         <div className="flex items-center gap-2 bg-card/80 backdrop-blur-sm border rounded-full p-2 shadow-lg">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant={activeView === item.id ? 'default' : 'ghost'}
                size="lg"
                className="rounded-full px-6 py-3 transition-all duration-300"
                onClick={item.action}
              >
                <item.icon className="mr-2 h-5 w-5" />
                {item.label}
              </Button>
            ))}
             <div className="h-8 border-l border-border mx-2"></div>
             {resourceItems.map((item) => (
                <Button
                    key={item.id}
                    variant='ghost'
                    size="lg"
                    className="rounded-full px-6 py-3 transition-all duration-300"
                    onClick={item.action}
                >
                    <item.icon className="mr-2 h-5 w-5" />
                    {item.label}
                </Button>
             ))}
         </div>
       </footer>
    </div>
  );
}

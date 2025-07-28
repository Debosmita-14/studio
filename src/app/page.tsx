
'use client';

import React, { useState } from 'react';
import { Header } from '@/components/header';
import { ImageSolver } from '@/components/image-solver';
import { AlgorithmGuide } from '@/components/algorithm-guide';
import { SpeedTimer } from '@/components/speed-timer';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import {
  Settings,
  List,
  Users,
  Box,
  Wand2,
  BookOpen,
  Timer,
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { SettingsPage } from '@/components/settings-page';
import { NotationGuide } from '@/components/notation-guide';
import { Community } from '@/components/community';


export default function Home() {
  const [activeView, setActiveView] = useState('solver');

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
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
           <div className="flex items-center gap-2">
              <Box className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-primary font-headline">
                Cube Master
              </h1>
            </div>
        </SidebarHeader>
        <SidebarContent className="flex flex-col justify-between">
          <SidebarGroup>
            <SidebarGroupLabel>Resources & Settings</SidebarGroupLabel>
            <SidebarMenu>
               <SidebarMenuItem>
                  <Dialog>
                    <DialogTrigger asChild>
                       <SidebarMenuButton tooltip="Settings">
                          <Settings />
                          Settings
                       </SidebarMenuButton>
                    </DialogTrigger>
                    <DialogContent className="max-w-xl">
                      <DialogHeader>
                          <DialogTitle>Settings</DialogTitle>
                          <DialogDescription>Customize your experience.</DialogDescription>
                      </DialogHeader>
                      <SettingsPage />
                    </DialogContent>
                  </Dialog>
               </SidebarMenuItem>
               <SidebarMenuItem>
                 <Dialog>
                    <DialogTrigger asChild>
                       <SidebarMenuButton tooltip="Move Notation Reference">
                          <List />
                          Notation Guide
                       </SidebarMenuButton>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                        <DialogHeader>
                            <DialogTitle>Move Notation Reference</DialogTitle>
                            <DialogDescription>The language of cubing. Understand the moves to master the algorithms.</DialogDescription>
                        </DialogHeader>
                        <NotationGuide />
                    </DialogContent>
                 </Dialog>
               </SidebarMenuItem>
                <SidebarMenuItem>
                   <Dialog>
                      <DialogTrigger asChild>
                         <SidebarMenuButton tooltip="Community Links">
                            <Users />
                            Community
                         </SidebarMenuButton>
                      </DialogTrigger>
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
                </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarGroupLabel>Features</SidebarGroupLabel>
            <SidebarMenu className="flex-row md:flex-col lg:flex-row items-center justify-center md:justify-start lg:justify-center gap-2">
               <SidebarMenuItem className="w-full">
                  <SidebarMenuButton className="w-full justify-center" tooltip="AI Solver" onClick={() => setActiveView('solver')} isActive={activeView === 'solver'}>
                      <Wand2 />
                      <span className="group-data-[collapsible=icon]:hidden">Solver</span>
                  </SidebarMenuButton>
               </SidebarMenuItem>
                <SidebarMenuItem className="w-full">
                    <SidebarMenuButton className="w-full justify-center" tooltip="Algorithm Guide" onClick={() => setActiveView('guide')} isActive={activeView === 'guide'}>
                        <BookOpen />
                        <span className="group-data-[collapsible=icon]:hidden">Guide</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem className="w-full">
                    <SidebarMenuButton className="w-full justify-center" tooltip="Speed Timer" onClick={() => setActiveView('timer')} isActive={activeView === 'timer'}>
                        <Timer />
                        <span className="group-data-[collapsible=icon]:hidden">Timer</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>

      <SidebarInset>
        <Header />
        <main className="flex-1 p-4 sm:p-6 md:p-8">
            {renderActiveView()}
        </main>
         <footer className="border-t py-4 text-center text-sm text-muted-foreground bg-card/50 backdrop-blur-sm">
            <p>Master the cube, one turn at a time.</p>
        </footer>
      </SidebarInset>
    </SidebarProvider>
  );
}

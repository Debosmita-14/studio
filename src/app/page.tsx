
'use client';

import React from 'react';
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
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { SettingsPage } from '@/components/settings-page';
import { NotationGuide } from '@/components/notation-guide';
import { Community } from '@/components/community';


export default function Home() {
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
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Features</SidebarGroupLabel>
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
        </SidebarContent>
      </Sidebar>

      <SidebarInset>
        <Header />
        <main className="flex-1 p-4 sm:p-6 md:p-8">
            <div className="grid grid-cols-1 xl:grid-cols-5 gap-8 items-start">
                <div className="xl:col-span-3 grid gap-8">
                    <ImageSolver />
                </div>
                <div className="xl:col-span-2 grid gap-8">
                    <AlgorithmGuide />
                </div>
                <div className="xl:col-span-5">
                    <SpeedTimer />
                </div>
            </div>
        </main>
         <footer className="border-t py-4 text-center text-sm text-muted-foreground bg-card/50 backdrop-blur-sm">
            <p>Master the cube, one turn at a time.</p>
        </footer>
      </SidebarInset>
    </SidebarProvider>
  );
}

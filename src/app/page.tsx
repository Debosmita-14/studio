import { Header } from '@/components/header';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ImageSolver } from '@/components/image-solver';
import { AlgorithmGuide } from '@/components/algorithm-guide';
import { SpeedTimer } from '@/components/speed-timer';
import { NotationGuide } from '@/components/notation-guide';
import { BrainCircuit, BookOpen, Timer, List, Settings } from 'lucide-react';
import { SettingsPage } from '@/components/settings-page';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <Tabs defaultValue="solve" className="w-full">
          <TabsList className="grid w-full grid-cols-3 md:grid-cols-5 h-auto">
            <TabsTrigger value="solve" className="py-2 text-xs sm:text-sm">
              <BrainCircuit className="mr-2 h-4 w-4" /> Solve with AI
            </TabsTrigger>
            <TabsTrigger value="guide" className="py-2 text-xs sm:text-sm">
              <BookOpen className="mr-2 h-4 w-4" /> Algorithm Guide
            </TabsTrigger>
            <TabsTrigger value="timer" className="py-2 text-xs sm:text-sm">
              <Timer className="mr-2 h-4 w-4" /> Speed Timer
            </TabsTrigger>
            <TabsTrigger value="notation" className="py-2 text-xs sm:text-sm">
              <List className="mr-2 h-4 w-4" /> Move Notation
            </TabsTrigger>
            <TabsTrigger value="settings" className="py-2 text-xs sm:text-sm">
              <Settings className="mr-2 h-4 w-4" /> Settings
            </TabsTrigger>
          </TabsList>
          <TabsContent value="solve" className="mt-6">
            <ImageSolver />
          </TabsContent>
          <TabsContent value="guide" className="mt-6">
            <AlgorithmGuide />
          </TabsContent>
          <TabsContent value="timer" className="mt-6">
            <SpeedTimer />
          </TabsContent>
          <TabsContent value="notation" className="mt-6">
            <NotationGuide />
          </TabsContent>
          <TabsContent value="settings" className="mt-6">
            <SettingsPage />
          </TabsContent>
        </Tabs>
      </main>
      <footer className="border-t py-4 text-center text-sm text-muted-foreground">
        <p>Master the cube, one turn at a time.</p>
      </footer>
    </div>
  );
}

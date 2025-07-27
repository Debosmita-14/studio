import { Header } from '@/components/header';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ImageSolver } from '@/components/image-solver';
import { AlgorithmGuide } from '@/components/algorithm-guide';
import { SpeedTimer } from '@/components/speed-timer';
import { NotationGuide } from '@/components/notation-guide';
import { BrainCircuit, BookOpen, Timer, List, Users } from 'lucide-react';
import { Community } from '@/components/community';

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
            <TabsTrigger value="community" className="py-2 text-xs sm:text-sm">
              <Users className="mr-2 h-4 w-4" /> Community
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
          <TabsContent value="community" className="mt-6">
            <Community />
          </TabsContent>
        </Tabs>
      </main>
      <footer className="border-t py-4 text-center text-sm text-muted-foreground">
        <p>Master the cube, one turn at a time.</p>
      </footer>
    </div>
  );
}

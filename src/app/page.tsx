import { Header } from '@/components/header';
import { ImageSolver } from '@/components/image-solver';
import { AlgorithmGuide } from '@/components/algorithm-guide';
import { SpeedTimer } from '@/components/speed-timer';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/30">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 grid gap-8">
            <ImageSolver />
          </div>
          <div className="lg:col-span-1 grid gap-8">
            <SpeedTimer />
          </div>
        </div>
        <div className="mt-8">
          <AlgorithmGuide />
        </div>
      </main>
      <footer className="border-t py-4 text-center text-sm text-muted-foreground bg-card/50 backdrop-blur-sm">
        <p>Master the cube, one turn at a time.</p>
      </footer>
    </div>
  );
}

'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Play, Pause, RotateCcw, Award } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function SpeedTimer() {
  const [time, setTime] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const { toast } = useToast();

  const formatTime = useCallback((timeInMs: number) => {
    const minutes = Math.floor(timeInMs / 60000);
    const seconds = Math.floor((timeInMs % 60000) / 1000);
    const milliseconds = Math.floor((timeInMs % 1000) / 10);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(2, '0')}`;
  }, []);

  useEffect(() => {
    if (isActive) {
      const startTime = Date.now() - time;
      intervalRef.current = setInterval(() => {
        setTime(Date.now() - startTime);
      }, 10);
    } else if (!isActive && intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isActive, time]);

  const handleStartPause = () => {
    if (isActive && time > 0) {
      setLaps(prev => [time, ...prev].slice(0, 5));
      toast({
        title: "Time saved!",
        description: `Your time of ${formatTime(time)} has been recorded.`,
      })
    }
    setIsActive(!isActive);
  };

  const handleReset = () => {
    setIsActive(false);
    setTime(0);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-center">Speed Cube Timer</CardTitle>
        <CardDescription className="text-center">Time your solves and track your progress. Press Start, solve, then press Stop.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6">
        <div className="text-5xl md:text-7xl font-mono text-primary font-bold tracking-wider bg-card p-4 sm:p-6 rounded-lg shadow-inner w-full text-center">
          {formatTime(time)}
        </div>
        <div className="flex gap-4">
          <Button onClick={handleStartPause} size="lg" className="w-36">
            {isActive ? <Pause className="mr-2" /> : <Play className="mr-2" />}
            {isActive ? 'Stop' : 'Start'}
          </Button>
          <Button onClick={handleReset} variant="outline" size="lg" className="w-36">
            <RotateCcw className="mr-2" />
            Reset
          </Button>
        </div>
        {laps.length > 0 && (
          <div className="w-full pt-6 mt-6 border-t">
            <h3 className="text-lg font-semibold text-center mb-4 flex items-center justify-center gap-2"><Award className="h-5 w-5 text-primary" />Recent Times</h3>
            <ul className="space-y-2 text-center text-muted-foreground font-mono">
              {laps.map((lap, index) => (
                <li key={index} className="bg-muted/50 p-2 rounded-md">
                  {formatTime(lap)}
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

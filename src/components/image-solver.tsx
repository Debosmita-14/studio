'use client';

import { useState, useRef, ChangeEvent } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { imageToSolve, ImageToSolveOutput } from '@/ai/flows/image-to-solve';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader, Upload, AlertCircle, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from './ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

type CubeFace = 'front' | 'back' | 'up' | 'down' | 'left' | 'right';

export function ImageSolver() {
  const [imagePreviews, setImagePreviews] = useState<Record<CubeFace, string | null>>({
    front: null, back: null, up: null, down: null, left: null, right: null
  });
  const [imageData, setImageData] = useState<Record<CubeFace, string | null>>({
    front: null, back: null, up: null, down: null, left: null, right: null
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ImageToSolveOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRefs = {
    front: useRef<HTMLInputElement>(null),
    back: useRef<HTMLInputElement>(null),
    up: useRef<HTMLInputElement>(null),
    down: useRef<HTMLInputElement>(null),
    left: useRef<HTMLInputElement>(null),
    right: useRef<HTMLInputElement>(null),
  };
  const { toast } = useToast();

  const handleFileChange = (face: CubeFace) => (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) { // 4MB limit for GenAI
        toast({
          variant: "destructive",
          title: "File too large",
          description: "Please upload an image smaller than 4MB.",
        });
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result as string;
        setImagePreviews(prev => ({ ...prev, [face]: dataUrl }));
        setImageData(prev => ({ ...prev, [face]: dataUrl }));
      };
      reader.readAsDataURL(file);
      setResult(null);
      setError(null);
    }
  };

  const handleSolve = async () => {
    const allImagesPresent = Object.values(imageData).every(img => img !== null);
    if (!allImagesPresent) {
      toast({
        variant: "destructive",
        title: "Missing Images",
        description: "Please upload an image for all six faces of the cube.",
      });
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const response = await imageToSolve(imageData as Record<CubeFace, string>);
      setResult(response);
    } catch (e: any) {
      setError(e.message || 'An unexpected error occurred.');
      toast({
        variant: "destructive",
        title: "Error solving cube",
        description: e.message || "Please try again with a clearer image.",
      });
    } finally {
      setLoading(false);
    }
  };

  const faces: CubeFace[] = ['front', 'back', 'up', 'down', 'left', 'right'];
  const allImagesUploaded = Object.values(imageData).every(img => img !== null);

  return (
    <Card className="grid md:grid-cols-2 gap-8 items-start w-full">
        <div className="md:col-span-1">
            <CardHeader>
                <CardTitle>Solve with AI</CardTitle>
                <CardDescription>Upload pictures for all six faces of your scrambled Rubik's Cube.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {faces.map((face) => (
                <div key={face} className="space-y-2">
                    <Label htmlFor={`cube-image-${face}`} className="capitalize">{face} Face</Label>
                    <Input id={`cube-image-${face}`} type="file" accept="image/*" onChange={handleFileChange(face)} ref={fileInputRefs[face]} className="file:text-primary"/>
                    {imagePreviews[face] ? (
                    <div className="relative aspect-square w-full mt-2 rounded-md overflow-hidden border-2 border-primary/50 shadow-inner">
                        <Image src={imagePreviews[face]!} alt={`${face} face preview`} layout="fill" objectFit="cover" />
                    </div>
                    ) : (
                    <div className="relative aspect-square w-full mt-2 rounded-md border-dashed border-2 flex flex-col items-center justify-center text-muted-foreground bg-muted/30">
                        <Upload className="h-8 w-8" />
                    </div>
                    )}
                </div>
                ))}
            </div>
            </CardContent>
            <CardFooter>
            <Button onClick={handleSolve} disabled={loading || !allImagesUploaded} className="w-full">
                {loading ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                {loading ? 'Analyzing...' : 'Solve my Cube!'}
            </Button>
            </CardFooter>
        </div>
      <div className="md:col-span-1">
        <CardHeader>
          <CardTitle>Solution Steps</CardTitle>
          <CardDescription>The solution steps will appear here after analysis.</CardDescription>
        </CardHeader>
        <CardContent className="min-h-[300px] max-h-[500px] overflow-auto">
          {loading && (
             <div className="space-y-4">
               <div className="flex items-center space-x-2">
                 <Loader className="h-5 w-5 animate-spin text-primary"/>
                 <p className="text-muted-foreground">Generating solution...</p>
               </div>
               <div className="space-y-3 mt-4">
                 <Skeleton className="h-4 w-3/4" />
                 <Skeleton className="h-4 w-1/2" />
                 <Skeleton className="h-4 w-2/3" />
                 <Skeleton className="h-4 w-3/4" />
                 <Skeleton className="h-4 w-5/6" />
               </div>
             </div>
          )}
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Analysis Failed</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          {result && result.steps && (
            <div className="overflow-auto">
              <Table>
                <TableHeader className="sticky top-0 bg-card/80 backdrop-blur-sm">
                  <TableRow>
                    <TableHead className="w-[100px]">Move</TableHead>
                    <TableHead>Description</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {result.steps.map((step, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-mono font-bold text-primary">{step.move}</TableCell>
                      <TableCell>{step.description}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
           {!loading && !result && !error && (
            <div className="text-center text-muted-foreground py-10 h-full flex flex-col justify-center items-center">
              <p>Your solution is waiting.</p>
            </div>
           )}
        </CardContent>
      </div>
    </Card>
  );
}

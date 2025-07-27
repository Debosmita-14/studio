'use client';

import { useState, useRef } from 'react';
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

export function ImageSolver() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageData, setImageData] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ImageToSolveOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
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
        setImagePreview(dataUrl);
        setImageData(dataUrl);
      };
      reader.readAsDataURL(file);
      setResult(null);
      setError(null);
    }
  };

  const handleSolve = async () => {
    if (!imageData) {
      toast({
        variant: "destructive",
        title: "No image selected",
        description: "Please upload an image of your cube first.",
      });
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const response = await imageToSolve({ photoDataUri: imageData });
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

  return (
    <div className="grid md:grid-cols-2 gap-8 items-start">
      <Card>
        <CardHeader>
          <CardTitle>1. Upload Cube Image</CardTitle>
          <CardDescription>Upload a clear picture of your scrambled Rubik's Cube.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="cube-image">Cube Image</Label>
            <Input id="cube-image" type="file" accept="image/*" onChange={handleFileChange} ref={fileInputRef} className="file:text-primary"/>
          </div>
          {imagePreview ? (
            <div className="relative aspect-square w-full mt-4 rounded-md overflow-hidden border-2 border-primary/50 shadow-inner">
              <Image src={imagePreview} alt="Rubik's Cube preview" layout="fill" objectFit="cover" data-ai-hint="rubiks cube" />
            </div>
          ) : (
             <div className="relative aspect-square w-full mt-4 rounded-md border-dashed border-2 flex flex-col items-center justify-center text-muted-foreground bg-muted/30">
              <Upload className="h-12 w-12 mb-2" />
              <p>Image preview will appear here</p>
             </div>
          )}
        </CardContent>
        <CardFooter>
          <Button onClick={handleSolve} disabled={loading || !imageData} className="w-full">
            {loading ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
            {loading ? 'Analyzing...' : 'Solve my Cube!'}
          </Button>
        </CardFooter>
      </Card>
      <Card className="sticky top-24">
        <CardHeader>
          <CardTitle>2. Follow The Steps</CardTitle>
          <CardDescription>The solution steps will appear here after analysis.</CardDescription>
        </CardHeader>
        <CardContent className="min-h-[300px]">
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
          {result && (
            <div>
              <h3 className="font-bold mb-2">Solution Steps:</h3>
              <pre className="bg-muted p-4 rounded-md whitespace-pre-wrap font-mono text-sm max-h-[400px] overflow-auto">{result.steps}</pre>
            </div>
          )}
           {!loading && !result && !error && (
            <div className="text-center text-muted-foreground py-10 h-full flex flex-col justify-center items-center">
              <p>Your solution is waiting.</p>
            </div>
           )}
        </CardContent>
      </Card>
    </div>
  );
}

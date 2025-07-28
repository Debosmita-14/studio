"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Cube3D from '@/components/cube-3d';
import { Separator } from './ui/separator';
import React from 'react';
import { Button } from './ui/button';
import { Play } from 'lucide-react';

const cfopAlgorithms = {
  "Cross": ["F", "R", "U", "R'", "U'", "F'"],
  "F2L-1": ["U", "R", "U'", "R'"],
  "OLL-1": ["R", "U", "R'", "U'", "R'", "F", "R", "F'"],
  "PLL-1": ["R", "U'", "R", "U", "R", "U", "R", "U'", "R'", "U'", "R2"],
};

const rouxAlgorithms = {
  "First Block": ["R", "U", "R'"],
  "Second Block": ["L'", "U'", "L"],
  "CMLL-1": ["R", "U2", "R'", "U'", "R", "U'", "R'"],
  "LSE-1": ["M'", "U", "M", "U", "M'", "U2", "M"],
};

export function AlgorithmGuide() {
  const [moves, setMoves] = React.useState<string[]>([]);
  const [animationKey, setAnimationKey] = React.useState(0);

  const handleMoveClick = (algorithm: string[]) => {
    setMoves(algorithm);
    setAnimationKey(prevKey => prevKey + 1);
  };

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Algorithm Guide</CardTitle>
          <CardDescription>Learn popular methods to solve the Rubik's Cube. Click a step to see it in action.</CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="cfop">
              <AccordionTrigger className="text-xl font-semibold">CFOP Method</AccordionTrigger>
              <AccordionContent className="space-y-4 pt-4">
                <p>The CFOP (Cross, F2L, OLL, PLL) method is one of the most popular methods for speedsolving the Rubik's Cube.</p>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-lg">1. Cross</h3>
                      <Button size="sm" variant="outline" onClick={() => handleMoveClick(cfopAlgorithms['Cross'])}>
                        <Play className="mr-2 h-4 w-4" /> Play
                      </Button>
                    </div>
                    <p className="text-muted-foreground mt-2">Solve the white cross on the bottom face, with edge pieces matching the side center pieces.</p>
                  </div>
                  <Separator />
                  <div>
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-lg">2. First Two Layers (F2L)</h3>
                      <Button size="sm" variant="outline" onClick={() => handleMoveClick(cfopAlgorithms['F2L-1'])}>
                         <Play className="mr-2 h-4 w-4" /> Play
                      </Button>
                    </div>
                    <p className="text-muted-foreground mt-2">Solve the first two layers simultaneously by pairing up a corner and an edge piece and inserting them.</p>
                  </div>
                   <Separator />
                  <div>
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-lg">3. Orient Last Layer (OLL)</h3>
                      <Button size="sm" variant="outline" onClick={() => handleMoveClick(cfopAlgorithms['OLL-1'])}>
                         <Play className="mr-2 h-4 w-4" /> Play
                      </Button>
                    </div>
                    <p className="text-muted-foreground mt-2">Orient all the pieces of the last layer so that the top face is all one color (yellow).</p>
                  </div>
                   <Separator />
                  <div>
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-lg">4. Permute Last Layer (PLL)</h3>
                       <Button size="sm" variant="outline" onClick={() => handleMoveClick(cfopAlgorithms['PLL-1'])}>
                         <Play className="mr-2 h-4 w-4" /> Play
                      </Button>
                    </div>
                    <p className="text-muted-foreground mt-2">Permute the pieces of the last layer to solve the cube completely.</p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="roux">
              <AccordionTrigger className="text-xl font-semibold">Roux Method</AccordionTrigger>
              <AccordionContent className="space-y-4 pt-4">
                <p>The Roux method is another efficient speedsolving method known for its low move count. It involves building two blocks, solving the last six edges, and finally the last four corners.</p>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-lg">1. First Block</h3>
                      <Button size="sm" variant="outline" onClick={() => handleMoveClick(rouxAlgorithms['First Block'])}>
                         <Play className="mr-2 h-4 w-4" /> Play
                      </Button>
                    </div>
                    <p className="text-muted-foreground mt-2">Build a 1x2x3 block on one side of the cube, typically the left side.</p>
                  </div>
                  <Separator />
                  <div>
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-lg">2. Second Block</h3>
                      <Button size="sm" variant="outline" onClick={() => handleMoveClick(rouxAlgorithms['Second Block'])}>
                         <Play className="mr-2 h-4 w-4" /> Play
                      </Button>
                    </div>
                    <p className="text-muted-foreground mt-2">Build a second 1x2x3 block on the opposite side, without disturbing the first block.</p>
                  </div>
                  <Separator />
                  <div>
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-lg">3. Corner-M-Slice-Edge (CMLL)</h3>
                      <Button size="sm" variant="outline" onClick={() => handleMoveClick(rouxAlgorithms['CMLL-1'])}>
                         <Play className="mr-2 h-4 w-4" /> Play
                      </Button>
                    </div>
                    <p className="text-muted-foreground mt-2">Orient and permute the last four corners using a set of algorithms. This step also orients the last six edges.</p>
                  </div>
                  <Separator />
                  <div>
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-lg">4. Last Six Edges (LSE)</h3>
                      <Button size="sm" variant="outline" onClick={() => handleMoveClick(rouxAlgorithms['LSE-1'])}>
                         <Play className="mr-2 h-4 w-4" /> Play
                      </Button>
                    </div>
                    <p className="text-muted-foreground mt-2">Solve the remaining six edges using only moves of the U-face and the M-slice to complete the cube.</p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
      <div className="lg:col-span-1">
        <Card className="sticky top-24">
            <CardHeader>
                <CardTitle>Interactive Cube</CardTitle>
                <CardDescription>Click and drag to rotate the cube or watch an algorithm in action.</CardDescription>
            </CardHeader>
            <CardContent>
                <Cube3D key={animationKey} moves={moves} onMovesComplete={() => setMoves([])} />
            </CardContent>
        </Card>
      </div>
    </div>
  );
}

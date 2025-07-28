"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Image from 'next/image';
import Cube3D from '@/components/cube-3d';
import { Separator } from './ui/separator';

export function AlgorithmGuide() {
  return (
    <div className="grid lg:grid-cols-3 gap-8">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Algorithm Guide</CardTitle>
          <CardDescription>Learn popular methods to solve the Rubik's Cube.</CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="cfop">
              <AccordionTrigger className="text-xl font-semibold">CFOP Method</AccordionTrigger>
              <AccordionContent className="space-y-4 pt-4">
                <p>The CFOP (Cross, F2L, OLL, PLL) method is one of the most popular methods for speedsolving the Rubik's Cube.</p>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold text-lg">1. Cross</h3>
                    <p className="text-muted-foreground">Solve the white cross on the bottom face, with edge pieces matching the side center pieces.</p>
                    <Image src="https://placehold.co/600x400.png" alt="A Rubik's cube showing a solved white cross on the bottom face, with the white edge pieces correctly aligned with the red, green, orange, and blue center pieces." width={600} height={400} className="rounded-md mt-2 w-full max-w-sm" data-ai-hint="solved white cross" />
                  </div>
                  <Separator />
                  <div>
                    <h3 className="font-bold text-lg">2. First Two Layers (F2L)</h3>
                    <p className="text-muted-foreground">Solve the first two layers simultaneously by pairing up a corner and an edge piece and inserting them.</p>
                    <Image src="https://placehold.co/600x400.png" alt="A Rubik's cube with the first two layers completed." width={600} height={400} className="rounded-md mt-2 w-full max-w-sm" data-ai-hint="cube two layers" />
                  </div>
                   <Separator />
                  <div>
                    <h3 className="font-bold text-lg">3. Orient Last Layer (OLL)</h3>
                    <p className="text-muted-foreground">Orient all the pieces of the last layer so that the top face is all one color (yellow).</p>
                    <Image src="https://placehold.co/600x400.png" alt="A Rubik's cube with the yellow face oriented, but the sides of the top layer are not yet permuted." width={600} height={400} className="rounded-md mt-2 w-full max-w-sm" data-ai-hint="yellow face oriented" />
                  </div>
                   <Separator />
                  <div>
                    <h3 className="font-bold text-lg">4. Permute Last Layer (PLL)</h3>
                    <p className="text-muted-foreground">Permute the pieces of the last layer to solve the cube completely.</p>
                    <Image src="https://placehold.co/600x400.png" alt="A fully solved Rubik's cube, representing the completion of the PLL step." width={600} height={400} className="rounded-md mt-2 w-full max-w-sm" data-ai-hint="solved cube" />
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
                    <h3 className="font-bold text-lg">1. First Block</h3>
                    <p className="text-muted-foreground">Build a 1x2x3 block on one side of the cube, typically the left side.</p>
                    <Image src="https://placehold.co/600x400.png" alt="A Rubik's cube showing the first 1x2x3 block built for the Roux method." width={600} height={400} className="rounded-md mt-2 w-full max-w-sm" data-ai-hint="roux first block" />
                  </div>
                  <Separator />
                  <div>
                    <h3 className="font-bold text-lg">2. Second Block</h3>
                    <p className="text-muted-foreground">Build a second 1x2x3 block on the opposite side, without disturbing the first block.</p>
                    <Image src="https://placehold.co/600x400.png" alt="A Rubik's cube with two 1x2x3 blocks built on opposite sides." width={600} height={400} className="rounded-md mt-2 w-full max-w-sm" data-ai-hint="roux second block" />
                  </div>
                  <Separator />
                  <div>
                    <h3 className="font-bold text-lg">3. Corner-M-Slice-Edge (CMLL)</h3>
                    <p className="text-muted-foreground">Orient and permute the last four corners using a set of algorithms. This step also orients the last six edges.</p>
                    <Image src="https://placehold.co/600x400.png" alt="A Rubik's cube showing the last four corners solved." width={600} height={400} className="rounded-md mt-2 w-full max-w-sm" data-ai-hint="roux cmll" />
                  </div>
                  <Separator />
                  <div>
                    <h3 className="font-bold text-lg">4. Last Six Edges (LSE)</h3>
                    <p className="text-muted-foreground">Solve the remaining six edges using only moves of the U-face and the M-slice to complete the cube.</p>
                    <Image src="https://placehold.co/600x400.png" alt="A Rubik's cube with the last six edges being solved." width={600} height={400} className="rounded-md mt-2 w-full max-w-sm" data-ai-hint="roux lse" />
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
                <CardDescription>Click and drag to rotate the cube.</CardDescription>
            </CardHeader>
            <CardContent>
                <Cube3D />
            </CardContent>
        </Card>
      </div>
    </div>
  );
}

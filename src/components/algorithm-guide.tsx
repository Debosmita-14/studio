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
                    <Image src="https://placehold.co/400x200.png" alt="An image showing the first step of the CFOP method for solving a Rubik's Cube, which is creating a cross on one face." width={400} height={200} className="rounded-md mt-2 w-full max-w-sm" data-ai-hint="cube cross" />
                  </div>
                  <Separator />
                  <div>
                    <h3 className="font-bold text-lg">2. First Two Layers (F2L)</h3>
                    <p className="text-muted-foreground">Solve the first two layers simultaneously by pairing up a corner and an edge piece and inserting them.</p>
                    <Image src="https://placehold.co/400x200.png" alt="An image showing the second step of the CFOP method, where the first two layers of the Rubik's Cube are solved." width={400} height={200} className="rounded-md mt-2 w-full max-w-sm" data-ai-hint="cube layers" />
                  </div>
                   <Separator />
                  <div>
                    <h3 className="font-bold text-lg">3. Orient Last Layer (OLL)</h3>
                    <p className="text-muted-foreground">Orient all the pieces of the last layer so that the top face is all one color (yellow).</p>
                    <Image src="https://placehold.co/400x200.png" alt="An image showing the third step of the CFOP method, Orient Last Layer (OLL), where the top layer of the Rubik's Cube is oriented to be a single color." width={400} height={200} className="rounded-md mt-2 w-full max-w-sm" data-ai-hint="cube top" />
                  </div>
                   <Separator />
                  <div>
                    <h3 className="font-bold text-lg">4. Permute Last Layer (PLL)</h3>
                    <p className="text-muted-foreground">Permute the pieces of the last layer to solve the cube completely.</p>
                    <Image src="https://placehold.co/400x200.png" alt="An image showing the final step of the CFOP method, Permute Last Layer (PLL), resulting in a fully solved Rubik's Cube." width={400} height={200} className="rounded-md mt-2 w-full max-w-sm" data-ai-hint="cube solved" />
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="roux">
              <AccordionTrigger className="text-xl font-semibold">Roux Method</AccordionTrigger>
              <AccordionContent className="pt-4">
                <p>The Roux method is another efficient speedsolving method known for its low move count. It involves building two blocks, solving the last six edges, and finally the last four corners.</p>
                <Image src="https://placehold.co/600x300.png" alt="An image illustrating the Roux method for solving a Rubik's Cube, highlighting its block-building approach." width={600} height={300} className="rounded-md mt-2 w-full" data-ai-hint="cube method" />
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

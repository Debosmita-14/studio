'use server';

/**
 * @fileOverview This file defines a Genkit flow for solving a Rubik's Cube from an image.
 *
 * It includes:
 * - imageToSolve: An async function that takes an image of a Rubik's Cube and returns step-by-step instructions to solve it.
 * - ImageToSolveInput: The input type for the imageToSolve function.
 * - ImageToSolveOutput: The output type for the imageToSolve function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImageToSolveInputSchema = z.object({
  up: z.string().describe('Image of the Up face as a data URI.'),
  down: z.string().describe('Image of the Down face as a data URI.'),
  left: z.string().describe('Image of the Left face as a data URI.'),
  right: z.string().describe('Image of the Right face as a data URI.'),
  front: z.string().describe('Image of the Front face as a data URI.'),
  back: z.string().describe('Image of the Back face as a data URI.'),
});
export type ImageToSolveInput = z.infer<typeof ImageToSolveInputSchema>;

const SolutionStepSchema = z.object({
    move: z.string().describe("The standard notation for the move (e.g., R, U', F2)."),
    description: z.string().describe("A clear, beginner-friendly description of how to perform the move (e.g., 'Turn the right face clockwise.')."),
});

const ImageToSolveOutputSchema = z.object({
  steps: z
    .array(SolutionStepSchema)
    .describe('An array of step-by-step instructions to solve the Rubik\'s Cube.'),
});
export type ImageToSolveOutput = z.infer<typeof ImageToSolveOutputSchema>;

export async function imageToSolve(input: ImageToSolveInput): Promise<ImageToSolveOutput> {
  return imageToSolveFlow(input);
}

const prompt = ai.definePrompt({
  name: 'imageToSolvePrompt',
  input: {schema: ImageToSolveInputSchema},
  output: {schema: ImageToSolveOutputSchema},
  prompt: `You are an expert Rubik's Cube solver and a patient teacher for beginners. Given images of the six faces of a Rubik's Cube, provide step-by-step instructions to solve it.

Analyze the images to determine the current state of the Rubik's Cube. Generate a sequence of moves to solve the cube.

For each move, you must provide two things:
1. The standard notation (e.g., R, U', F2).
2. A clear, beginner-friendly description of the move (e.g., "Turn the right face clockwise.").

Your response must be an array of steps, where each step is an object containing the move and its description. Ensure the solution is optimal and efficient.

Here are the definitions for the move descriptions:
- R: Turn the right face clockwise.
- R': Turn the right face counter-clockwise.
- R2: Turn the right face twice (180 degrees).
- L: Turn the left face clockwise.
- L': Turn the left face counter-clockwise.
- L2: Turn the left face twice (180 degrees).
- U: Turn the up face clockwise.
- U': Turn the up face counter-clockwise.
- U2: Turn the up face twice (180 degrees).
- D: Turn the down face clockwise.
- D': Turn the down face counter-clockwise.
- D2: Turn the down face twice (180 degrees).
- F: Turn the front face clockwise.
- F': Turn the front face counter-clockwise.
- F2: Turn the front face twice (180 degrees).
- B: Turn the back face clockwise.
- B': Turn the back face counter-clockwise.
- B2: Turn the back face twice (180 degrees).

Here are the images for each face:
- Front: {{media url=front}}
- Back: {{media url=back}}
- Up: {{media url=up}}
- Down: {{media url=down}}
- Left: {{media url=left}}
- Right: {{media url=right}}
`,
});

const imageToSolveFlow = ai.defineFlow(
  {
    name: 'imageToSolveFlow',
    inputSchema: ImageToSolveInputSchema,
    outputSchema: ImageToSolveOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

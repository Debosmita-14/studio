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

const ImageToSolveOutputSchema = z.object({
  steps: z
    .string()
    .describe('Step-by-step instructions to solve the Rubik\'s Cube.'),
});
export type ImageToSolveOutput = z.infer<typeof ImageToSolveOutputSchema>;

export async function imageToSolve(input: ImageToSolveInput): Promise<ImageToSolveOutput> {
  return imageToSolveFlow(input);
}

const prompt = ai.definePrompt({
  name: 'imageToSolvePrompt',
  input: {schema: ImageToSolveInputSchema},
  output: {schema: ImageToSolveOutputSchema},
  prompt: `You are an expert Rubik's Cube solver. Given images of the six faces of a Rubik's Cube, provide step-by-step instructions to solve it.

Analyze the images to determine the current state of the Rubik's Cube. Generate a sequence of moves to solve the cube, using standard Rubik's Cube notation. Provide clear, concise instructions for each step. Ensure the solution is optimal and efficient. Format the output as a numbered list of moves.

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

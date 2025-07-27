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
  photoDataUri: z
    .string()
    .describe(
      'A photo of a Rubik\'s Cube, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // Properly escaped quotes.
    ),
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
  prompt: `You are an expert Rubik\'s Cube solver. Given an image of a Rubik\'s Cube, provide step-by-step instructions to solve it.

Image: {{media url=photoDataUri}}

Follow these steps:
1. Analyze the image to determine the current state of the Rubik\'s Cube.
2. Generate a sequence of moves to solve the cube, using standard Rubik\'s Cube notation.
3. Provide clear, concise instructions for each step.
4. Ensure the solution is optimal and efficient.
5. Format the output as a numbered list of moves.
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

'use server';

/**
 * @fileOverview Profile image generation flow using text prompts.
 *
 * - generateProfileImage - A function that generates a profile image based on a text prompt.
 * - GenerateProfileImageInput - The input type for the generateProfileImage function.
 * - GenerateProfileImageOutput - The return type for the generateProfileImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProfileImageInputSchema = z.object({
  prompt: z.string().describe('A text prompt describing the desired profile image.'),
});
export type GenerateProfileImageInput = z.infer<typeof GenerateProfileImageInputSchema>;

const GenerateProfileImageOutputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      'The generated profile image as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'      
    ),
});
export type GenerateProfileImageOutput = z.infer<typeof GenerateProfileImageOutputSchema>;

export async function generateProfileImage(input: GenerateProfileImageInput): Promise<GenerateProfileImageOutput> {
  return generateProfileImageFlow(input);
}

const generateProfileImagePrompt = ai.definePrompt({
  name: 'generateProfileImagePrompt',
  input: {schema: GenerateProfileImageInputSchema},
  output: {schema: GenerateProfileImageOutputSchema},
  prompt: `Generate a profile image based on the following description: {{{prompt}}}. Return the image as a data URI.`,
});

const generateProfileImageFlow = ai.defineFlow(
  {
    name: 'generateProfileImageFlow',
    inputSchema: GenerateProfileImageInputSchema,
    outputSchema: GenerateProfileImageOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: input.prompt,
    });
    if (!media) {
      throw new Error('No image was generated.');
    }

    return {imageDataUri: media.url!};
  }
);

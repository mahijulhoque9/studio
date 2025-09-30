'use server';
/**
 * @fileOverview Analyzes the context of a QR code and suggests relevant actions.
 *
 * - analyzeQrCode - A function that analyzes the QR code content.
 * - AnalyzeQrCodeInput - The input type for the analyzeQrCode function.
 * - AnalyzeQrCodeOutput - The return type for the analyzeQrCode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeQrCodeInputSchema = z.object({
  qrCodeText: z.string().describe('The text decoded from the QR code.'),
});
export type AnalyzeQrCodeInput = z.infer<typeof AnalyzeQrCodeInputSchema>;

const AnalyzeQrCodeOutputSchema = z.object({
  context: z.string().describe('The context of the QR code, e.g., payment, URL, contact info.'),
  suggestedAction: z
    .string()
    .describe('A suggested action based on the QR code context, e.g., pre-fill payment details, navigate to URL.'),
});
export type AnalyzeQrCodeOutput = z.infer<typeof AnalyzeQrCodeOutputSchema>;

export async function analyzeQrCode(input: AnalyzeQrCodeInput): Promise<AnalyzeQrCodeOutput> {
  return analyzeQrCodeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeQrCodePrompt',
  input: {schema: AnalyzeQrCodeInputSchema},
  output: {schema: AnalyzeQrCodeOutputSchema},
  prompt: `You are an AI assistant that analyzes QR code text and determines the context and suggested action.

Analyze the following QR code text:

{{qrCodeText}}

Determine the context of the QR code (e.g., payment details, URL, contact information) and suggest a relevant action for the user (e.g., pre-fill payment details, navigate to the URL, add contact to address book).

Context:
{{output.context}}

Suggested Action:
{{output.suggestedAction}}`,
});

const analyzeQrCodeFlow = ai.defineFlow(
  {
    name: 'analyzeQrCodeFlow',
    inputSchema: AnalyzeQrCodeInputSchema,
    outputSchema: AnalyzeQrCodeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

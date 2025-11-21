/**
 * @fileOverview An AI agent that provides smart, iterative suggestions to improve writing style for professional summaries.
 *
 * - improveWritingStyle - A function that enhances writing style based on content.
 * - ImproveWritingStyleInput - The input type for the improveWritingStyle function.
 * - ImproveWritingStyleOutput - The return type for the improveWritingStyle function.
 */

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImproveWritingStyleInputSchema = z.object({
  content: z.string().describe('The content to be improved for writing style.'),
});
export type ImproveWritingStyleInput = z.infer<typeof ImproveWritingStyleInputSchema>;

const ImproveWritingStyleOutputSchema = z.object({
  improvedContent: z.string().describe('The content with improved writing style suggestions applied.'),
});
export type ImproveWritingStyleOutput = z.infer<typeof ImproveWritingStyleOutputSchema>;

export async function improveWritingStyle(input: ImproveWritingStyleInput): Promise<ImproveWritingStyleOutput> {
  return improveWritingStyleFlow(input);
}

const improveWritingStylePrompt = ai.definePrompt({
  name: 'improveWritingStylePrompt',
  input: {schema: ImproveWritingStyleInputSchema},
  output: {schema: ImproveWritingStyleOutputSchema},
  prompt: `You are an AI assistant designed to improve the writing style of professional summaries.

  Given the following content, provide suggestions to enhance its style, clarity, and impact for a professional audience.

  Content: {{{content}}}

  Improved Content:`, // Ensure the output is valid and includes the improved content.
});

const improveWritingStyleFlow = ai.defineFlow(
  {
    name: 'improveWritingStyleFlow',
    inputSchema: ImproveWritingStyleInputSchema,
    outputSchema: ImproveWritingStyleOutputSchema,
  },
  async input => {
    const {output} = await improveWritingStylePrompt(input);
    return output!;
  }
);

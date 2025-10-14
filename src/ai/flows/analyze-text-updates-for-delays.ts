'use server';

/**
 * @fileOverview Analyzes text-based project updates for potential delays and cost overruns.
 *
 * - analyzeTextUpdatesForDelays - A function that analyzes text updates for delays and cost overruns.
 * - AnalyzeTextUpdatesInput - The input type for the analyzeTextUpdatesForDelays function.
 * - AnalyzeTextUpdatesOutput - The return type for the analyzeTextUpdatesForDelays function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeTextUpdatesInputSchema = z.object({
  textUpdate: z
    .string()
    .describe('The text-based project update to analyze.'),
});
export type AnalyzeTextUpdatesInput = z.infer<typeof AnalyzeTextUpdatesInputSchema>;

const AnalyzeTextUpdatesOutputSchema = z.object({
  potentialDelays: z.boolean().describe('Whether or not the update indicates potential delays.'),
  costOverruns: z.boolean().describe('Whether or not the update indicates potential cost overruns.'),
  summary: z.string().describe('A short summary of the analysis.'),
});
export type AnalyzeTextUpdatesOutput = z.infer<typeof AnalyzeTextUpdatesOutputSchema>;

export async function analyzeTextUpdatesForDelays(
  input: AnalyzeTextUpdatesInput
): Promise<AnalyzeTextUpdatesOutput> {
  return analyzeTextUpdatesForDelaysFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeTextUpdatesPrompt',
  input: {schema: AnalyzeTextUpdatesInputSchema},
  output: {schema: AnalyzeTextUpdatesOutputSchema},
  prompt: `You are an expert project manager analyzing construction project updates for potential issues.

  Analyze the following text update and determine if it indicates potential delays or cost overruns.

  Text Update: {{{textUpdate}}}

  Based on your analysis, set the potentialDelays and costOverruns output fields appropriately.
  Also, provide a short summary of your analysis in the summary output field.

  Consider factors like resource availability, task dependencies, and unexpected events when making your determination.
`,
});

const analyzeTextUpdatesForDelaysFlow = ai.defineFlow(
  {
    name: 'analyzeTextUpdatesForDelaysFlow',
    inputSchema: AnalyzeTextUpdatesInputSchema,
    outputSchema: AnalyzeTextUpdatesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {
      ...output!,
      summary: output!.summary,
    };
  }
);

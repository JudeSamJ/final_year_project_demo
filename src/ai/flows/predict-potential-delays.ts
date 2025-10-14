'use server';
/**
 * @fileOverview Predicts potential delays in a construction project based on historical data and current progress.
 *
 * - predictPotentialDelays - A function that predicts potential delays and provides recommendations.
 * - PredictPotentialDelaysInput - The input type for the predictPotentialDelays function.
 * - PredictPotentialDelaysOutput - The return type for the predictPotentialDelays function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictPotentialDelaysInputSchema = z.object({
  historicalData: z
    .string()
    .describe(
      'Historical data of similar construction projects, including task durations, resource allocation, and potential delays.'
    ),
  currentProgress: z
    .string()
    .describe(
      'Current project progress, including completed tasks, ongoing tasks, start and end dates, and current status.'
    ),
});
export type PredictPotentialDelaysInput = z.infer<
  typeof PredictPotentialDelaysInputSchema
>;

const PredictPotentialDelaysOutputSchema = z.object({
  predictedDelays: z
    .string()
    .describe(
      'A summary of potential delays, including the tasks affected and the estimated delay duration.'
    ),
  recommendations: z
    .string()
    .describe(
      'Recommendations for mitigating the potential delays, such as resource reallocation or task rescheduling.'
    ),
  confidenceLevel: z
    .number()
    .describe(
      'A confidence level (0-1) indicating the certainty of the delay prediction.'
    ),
});
export type PredictPotentialDelaysOutput = z.infer<
  typeof PredictPotentialDelaysOutputSchema
>;

export async function predictPotentialDelays(
  input: PredictPotentialDelaysInput
): Promise<PredictPotentialDelaysOutput> {
  return predictPotentialDelaysFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictPotentialDelaysPrompt',
  input: {schema: PredictPotentialDelaysInputSchema},
  output: {schema: PredictPotentialDelaysOutputSchema},
  prompt: `You are an AI project management assistant specializing in predicting construction project delays.

  Analyze the historical data and current project progress to predict potential delays, recommend mitigation strategies, and provide a confidence level for your predictions.

  Historical Data: {{{historicalData}}}
  Current Progress: {{{currentProgress}}}

  Based on this information, provide a summary of potential delays, recommendations, and a confidence level.`,
});

const predictPotentialDelaysFlow = ai.defineFlow(
  {
    name: 'predictPotentialDelaysFlow',
    inputSchema: PredictPotentialDelaysInputSchema,
    outputSchema: PredictPotentialDelaysOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

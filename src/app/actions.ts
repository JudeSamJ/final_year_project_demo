"use server";

import { z } from "zod";
import { analyzeTextUpdatesForDelays } from "@/ai/flows/analyze-text-updates-for-delays";
import { predictPotentialDelays } from "@/ai/flows/predict-potential-delays";
import type { Task } from "@/lib/data";

const textUpdateSchema = z.object({
  textUpdate: z.string().min(10, "Please provide a more detailed update."),
});

export type TextAnalysisState = {
  summary?: string;
  potentialDelays?: boolean;
  costOverruns?: boolean;
  error?: string;
};

export async function handleTextUpdateAnalysis(
  prevState: TextAnalysisState,
  formData: FormData
): Promise<TextAnalysisState> {
  const validatedFields = textUpdateSchema.safeParse({
    textUpdate: formData.get("textUpdate"),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.textUpdate?.[0],
    };
  }

  try {
    const result = await analyzeTextUpdatesForDelays({
      textUpdate: validatedFields.data.textUpdate,
    });
    return result;
  } catch (e) {
    return {
      error: "An unexpected error occurred. Please try again.",
    };
  }
}

export type DelayPredictionState = {
  predictedDelays?: string;
  recommendations?: string;
  confidenceLevel?: number;
  error?: string;
};

export async function handleDelayPrediction(
  tasks: Task[]
): Promise<DelayPredictionState> {
  const currentProgress = `
    Project Status Report:
    ${tasks
      .map(
        (task) =>
          `- Task: ${task.name}, Status: ${
            task.status
          }, Start: ${task.startDate.toLocaleDateString()}, End: ${task.endDate.toLocaleDateString()}`
      )
      .join("\n")}
    `;

  const historicalData = `
    Historical Project Data:
    - Project 'City Center Tower': Similar scope, experienced 2-week delay in framing due to material shortages.
    - Project 'Riverside Complex': Faced 1-month delay in HVAC phase because of subcontractor scheduling conflicts.
    - General Trend: Projects in this region often see 5-10% schedule slippage during winter months due to weather.
    `;

  try {
    const result = await predictPotentialDelays({
      currentProgress,
      historicalData,
    });
    return result;
  } catch (e) {
    return {
      error: "Failed to predict delays. Please try again later.",
    };
  }
}

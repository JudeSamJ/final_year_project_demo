import { config } from 'dotenv';
config();

import '@/ai/flows/predict-potential-delays.ts';
import '@/ai/flows/analyze-text-updates-for-delays.ts';
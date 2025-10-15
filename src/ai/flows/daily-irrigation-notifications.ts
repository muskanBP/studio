'use server';

/**
 * @fileOverview A flow that determines whether to send a daily irrigation notification to the farmer.
 *
 * - `sendDailyIrrigationNotification` - A function that determines and sends a daily irrigation notification.
 * - `SendDailyIrrigationNotificationInput` - The input type for the sendDailyIrrigationNotification function.
 * - `SendDailyIrrigationNotificationOutput` - The return type for the sendDailyIrrigationNotification function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SendDailyIrrigationNotificationInputSchema = z.object({
  soilMoisture: z.number().describe('The current soil moisture percentage.'),
  rainForecast: z
    .number()
    .describe('The probability of rain in the next 3 days (0-100).'),
  cropType: z.string().describe('The type of crop (e.g., wheat, sugarcane).'),
  growthStage: z.string().describe('The current growth stage of the crop.'),
  previousIrrigation: z
    .string()
    .describe('The date of the previous irrigation (YYYY-MM-DD).'),
});
export type SendDailyIrrigationNotificationInput = z.infer<
  typeof SendDailyIrrigationNotificationInputSchema
>;

const SendDailyIrrigationNotificationOutputSchema = z.object({
  shouldIrrigate: z
    .boolean()
    .describe('Whether or not irrigation is recommended.'),
  amount: z.string().describe('The amount of water to irrigate (e.g., 2 hours).'),
  message: z.string().describe('Summary message for the notification.'),
});
export type SendDailyIrrigationNotificationOutput = z.infer<
  typeof SendDailyIrrigationNotificationOutputSchema
>;

export async function sendDailyIrrigationNotification(
  input: SendDailyIrrigationNotificationInput
): Promise<SendDailyIrrigationNotificationOutput> {
  return sendDailyIrrigationNotificationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dailyIrrigationNotificationPrompt',
  input: {schema: SendDailyIrrigationNotificationInputSchema},
  output: {schema: SendDailyIrrigationNotificationOutputSchema},
  prompt: `You are an expert agricultural advisor. Given the following information, determine if irrigation is needed and the appropriate amount, and provide a summary for the user.

Soil Moisture: {{soilMoisture}}%
Rain Forecast (3 days): {{rainForecast}}%
Crop Type: {{cropType}}
Growth Stage: {{growthStage}}
Previous Irrigation: {{previousIrrigation}}

Based on this information, recommend whether to irrigate, the amount of water to use, and provide a concise message for the farmer, incorporating local context and language where appropriate.

Here are a few examples for formatting the summary:

Example 1:
{
  "shouldIrrigate": true,
  "amount": "2 hours",
  "message": "Bhai Ahmed, aaj apko khet ko 2 ghante paani dena hai."
}

Example 2:
{
  "shouldIrrigate": false,
  "amount": "skip",
  "message": "Kal barish hogi, paani mat do."
}
`,
});

const sendDailyIrrigationNotificationFlow = ai.defineFlow(
  {
    name: 'sendDailyIrrigationNotificationFlow',
    inputSchema: SendDailyIrrigationNotificationInputSchema,
    outputSchema: SendDailyIrrigationNotificationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

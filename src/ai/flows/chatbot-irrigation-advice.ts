'use server';

/**
 * @fileOverview A chatbot for providing irrigation advice to farmers.
 *
 * - getIrrigationAdvice - A function that takes a user query and returns irrigation advice.
 * - IrrigationAdviceInput - The input type for the getIrrigationAdvice function.
 * - IrrigationAdviceOutput - The return type for the getIrrigationAdvice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IrrigationAdviceInputSchema = z.object({
  query: z.string().describe('The user query in Urdu or English.'),
});
export type IrrigationAdviceInput = z.infer<typeof IrrigationAdviceInputSchema>;

const IrrigationAdviceOutputSchema = z.object({
  advice: z.string().describe('The AI-based irrigation advice in Urdu.'),
});
export type IrrigationAdviceOutput = z.infer<typeof IrrigationAdviceOutputSchema>;

export async function getIrrigationAdvice(input: IrrigationAdviceInput): Promise<IrrigationAdviceOutput> {
  return irrigationAdviceFlow(input);
}

const irrigationAdvicePrompt = ai.definePrompt({
  name: 'irrigationAdvicePrompt',
  input: {schema: IrrigationAdviceInputSchema},
  output: {schema: IrrigationAdviceOutputSchema},
  prompt: `You are a helpful agricultural assistant providing irrigation advice to farmers in Urdu.
  Respond to the following user query with AI-based irrigation advice in Urdu:
  
  User Query: {{{query}}}
  `,
});

const irrigationAdviceFlow = ai.defineFlow(
  {
    name: 'irrigationAdviceFlow',
    inputSchema: IrrigationAdviceInputSchema,
    outputSchema: IrrigationAdviceOutputSchema,
  },
  async input => {
    const {output} = await irrigationAdvicePrompt(input);
    return output!;
  }
);

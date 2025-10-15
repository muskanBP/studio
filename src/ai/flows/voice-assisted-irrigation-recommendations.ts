'use server';
/**
 * @fileOverview Provides AI-powered irrigation recommendations in Urdu via voice output.
 *
 * - getVoiceAssistedIrrigationRecommendation - A function that generates and returns irrigation recommendations in Urdu voice output.
 * - VoiceAssistedIrrigationRecommendationInput - The input type for the getVoiceAssistedIrrigationRecommendation function.
 * - VoiceAssistedIrrigationRecommendationOutput - The return type for the getVoiceAssistedIrrigationRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const VoiceAssistedIrrigationRecommendationInputSchema = z.object({
  soilMoisture: z.number().describe('The current soil moisture level as a percentage.'),
  rainForecastInDays: z.number().describe('The amount of rain forecast in the next 3 days (in mm).'),
  cropType: z.string().describe('The type of crop (e.g., wheat, sugarcane).'),
  growthStage: z.string().describe('The current growth stage of the crop (e.g., seedling, vegetative, reproductive).'),
  previousIrrigationPattern: z.string().describe('Description of previous irrigation, including method and dates.'),
});
export type VoiceAssistedIrrigationRecommendationInput = z.infer<typeof VoiceAssistedIrrigationRecommendationInputSchema>;

const VoiceAssistedIrrigationRecommendationOutputSchema = z.object({
  recommendation: z.string().describe('The irrigation recommendation in Urdu, spoken via voice.'),
  irrigationNeeded: z.boolean().describe('Whether irrigation is needed or not.')
});
export type VoiceAssistedIrrigationRecommendationOutput = z.infer<typeof VoiceAssistedIrrigationRecommendationOutputSchema>;

export async function getVoiceAssistedIrrigationRecommendation(input: VoiceAssistedIrrigationRecommendationInput): Promise<VoiceAssistedIrrigationRecommendationOutput> {
  return voiceAssistedIrrigationRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'voiceAssistedIrrigationRecommendationPrompt',
  input: {schema: VoiceAssistedIrrigationRecommendationInputSchema},
  output: {schema: VoiceAssistedIrrigationRecommendationOutputSchema},
  prompt: `You are an expert agricultural advisor, fluent in Urdu, providing irrigation recommendations to Pakistani farmers.

  Based on the following information, determine whether irrigation is needed and, if so, provide a recommendation in Urdu.  Be brief and concise.

  Soil Moisture: {{{soilMoisture}}}%
  Rain Forecast (3 days): {{{rainForecastInDays}}} mm
  Crop Type: {{{cropType}}}
  Growth Stage: {{{growthStage}}}
  Previous Irrigation Pattern: {{{previousIrrigationPattern}}}

  Respond in Urdu with a recommendation for the farmer. Also return whether irrigation is needed or not in the irrigationNeeded field. Ensure the Urdu is properly formatted and easy to understand when spoken.
  `,
});

const voiceAssistedIrrigationRecommendationFlow = ai.defineFlow(
  {
    name: 'voiceAssistedIrrigationRecommendationFlow',
    inputSchema: VoiceAssistedIrrigationRecommendationInputSchema,
    outputSchema: VoiceAssistedIrrigationRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);

    const ttsResponse = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Algenib' },
          },
        },
      },
      prompt: output?.recommendation ?? 'No recommendation available.'
    });

    let media = ttsResponse.media;

    if (!media) {
      throw new Error('no media returned');
    }

    const audioBuffer = Buffer.from(
        media.url.substring(media.url.indexOf(',') + 1),
        'base64'
    );

    const wavDataUri = 'data:audio/wav;base64,' + (await toWav(audioBuffer));

    return {
      recommendation: wavDataUri,
      irrigationNeeded: output?.irrigationNeeded ?? false
    };
  }
);

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs = [] as any[];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}

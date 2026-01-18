'use server';

/**
 * @fileOverview An AI agent that suggests the most convenient route (indoor vs. outdoor) based on weather and time.
 *
 * - suggestOptimalRoute - A function that suggests the best route.
 * - SuggestOptimalRouteInput - The input type for the suggestOptimalRoute function.
 * - SuggestOptimalRouteOutput - The return type for the suggestOptimalRoute function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestOptimalRouteInputSchema = z.object({
  startLocation: z.string().describe('The starting location.'),
  endLocation: z.string().describe('The destination location.'),
  currentTime: z.string().describe('The current time of day (e.g., 2:00 PM).'),
  currentWeather: z.string().describe('The current weather conditions (e.g., sunny, rainy, cloudy).'),
});
export type SuggestOptimalRouteInput = z.infer<typeof SuggestOptimalRouteInputSchema>;

const SuggestOptimalRouteOutputSchema = z.object({
  routeSuggestion: z.string().describe('The suggested route (indoor or outdoor) with reasoning.'),
});
export type SuggestOptimalRouteOutput = z.infer<typeof SuggestOptimalRouteOutputSchema>;

export async function suggestOptimalRoute(input: SuggestOptimalRouteInput): Promise<SuggestOptimalRouteOutput> {
  return suggestOptimalRouteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestOptimalRoutePrompt',
  input: {schema: SuggestOptimalRouteInputSchema},
  output: {schema: SuggestOptimalRouteOutputSchema},
  prompt: `You are an AI assistant that suggests the most convenient route on a college campus.

  Given the current weather conditions, time of day, starting location, and destination, determine whether an indoor or outdoor route is more suitable.

  Consider that outdoor routes are often more direct but may be less convenient based on weather conditions.

  Current Time: {{{currentTime}}}
  Current Weather: {{{currentWeather}}}
  Starting Location: {{{startLocation}}}
  Destination: {{{endLocation}}}

  Suggest the most convenient route with a brief explanation of your reasoning.
  For example:
  "I recommend taking the indoor route because it is currently raining."
  `,
});

const suggestOptimalRouteFlow = ai.defineFlow(
  {
    name: 'suggestOptimalRouteFlow',
    inputSchema: SuggestOptimalRouteInputSchema,
    outputSchema: SuggestOptimalRouteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

'use server';
/**
 * @fileOverview An AI agent that generates a misleading location name within a given timezone.
 *
 * - generateMisleadingLocationName - A function that generates a misleading location name.
 * - MisleadingLocationNameInput - The input type for the generateMisleadingLocationName function.
 * - MisleadingLocationNameOutput - The return type for the generateMisleadingLocationName function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MisleadingLocationNameInputSchema = z.object({
  timezone: z
    .string()
    .describe('The timezone for which to generate a misleading location name.'),
});
export type MisleadingLocationNameInput = z.infer<
  typeof MisleadingLocationNameInputSchema
>;

const MisleadingLocationNameOutputSchema = z.object({
  misleadingLocationName: z
    .string()
    .describe(
      'A plausible but incorrect location name within the specified timezone.'
    ),
});
export type MisleadingLocationNameOutput = z.infer<
  typeof MisleadingLocationNameOutputSchema
>;

export async function generateMisleadingLocationName(
  input: MisleadingLocationNameInput
): Promise<MisleadingLocationNameOutput> {
  return generateMisleadingLocationNameFlow(input);
}

const prompt = ai.definePrompt({
  name: 'misleadingLocationNamePrompt',
  input: {schema: MisleadingLocationNameInputSchema},
  output: {schema: MisleadingLocationNameOutputSchema},
  prompt: `You are a creative AI assistant. Your task is to generate a plausible but entirely fictional location name that sounds like it could exist in a given timezone.

Given the timezone: {{{timezone}}}

Generate a creative, and perhaps slightly humorous, misleading location name. This name should not be a real place.

For example, for 'America/New_York', you might suggest 'East Penguin' or 'Gotham City'.

Output only the generated name and nothing else.
  `,
});

const generateMisleadingLocationNameFlow = ai.defineFlow(
  {
    name: 'generateMisleadingLocationNameFlow',
    inputSchema: MisleadingLocationNameInputSchema,
    outputSchema: MisleadingLocationNameOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

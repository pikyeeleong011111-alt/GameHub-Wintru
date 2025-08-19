'use server';

/**
 * @fileOverview Recommends games based on user browsing history.
 *
 * - recommendGames - A function that recommends games based on user browsing history.
 * - RecommendGamesInput - The input type for the recommendGames function.
 * - RecommendGamesOutput - The return type for the recommendGames function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendGamesInputSchema = z.object({
  browsingHistory: z
    .array(z.string())
    .describe('An array of game titles the user has browsed.'),
  numberOfRecommendations: z
    .number()
    .default(3)
    .describe('The number of game recommendations to return.'),
});
export type RecommendGamesInput = z.infer<typeof RecommendGamesInputSchema>;

const RecommendGamesOutputSchema = z.object({
  recommendations: z
    .array(z.string())
    .describe('An array of game titles recommended for the user.'),
});
export type RecommendGamesOutput = z.infer<typeof RecommendGamesOutputSchema>;

export async function recommendGames(input: RecommendGamesInput): Promise<RecommendGamesOutput> {
  return recommendGamesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendGamesPrompt',
  input: {schema: RecommendGamesInputSchema},
  output: {schema: RecommendGamesOutputSchema},
  prompt: `You are a game recommendation expert. Given a user's browsing history, you will recommend a list of games they might enjoy.

Browsing History:
{{#each browsingHistory}}
- {{this}}
{{/each}}

Please recommend {{numberOfRecommendations}} games based on the user's browsing history. Only return the names of the games.`,
});

const recommendGamesFlow = ai.defineFlow(
  {
    name: 'recommendGamesFlow',
    inputSchema: RecommendGamesInputSchema,
    outputSchema: RecommendGamesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

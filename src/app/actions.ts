'use server';

import { recommendGames } from '@/ai/flows/recommend-games';

export async function getRecommendations(browsingHistory: string[]) {
  try {
    if (browsingHistory.length === 0) {
      return [];
    }
    const result = await recommendGames({
      browsingHistory,
      numberOfRecommendations: 4,
    });
    return result.recommendations;
  } catch (error) {
    console.error('Error getting recommendations:', error);
    return null;
  }
}

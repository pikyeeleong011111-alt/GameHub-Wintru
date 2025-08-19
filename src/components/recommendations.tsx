'use client';

import { getRecommendations } from '@/app/actions';
import { Game, GAMES } from '@/lib/data';
import { useEffect, useState } from 'react';
import { GameCard } from './game-card';
import { Skeleton } from './ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { BrainCircuit } from 'lucide-react';

const browsingHistory = ['Cosmic Odyssey', 'The Weaver\'s Curse', 'Kingdoms Ascendant'];

export function Recommendations() {
  const [recommendedGames, setRecommendedGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRecommendations() {
      try {
        setLoading(true);
        const recommendedTitles = await getRecommendations(browsingHistory);
        if (recommendedTitles) {
          const gamesMap = new Map(GAMES.map((game) => [game.title.toLowerCase(), game]));
          const games = recommendedTitles
            .map((title) => gamesMap.get(title.toLowerCase()))
            .filter((game): game is Game => !!game);
          setRecommendedGames(games);
        }
      } catch (error) {
        console.error('Failed to fetch recommendations:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchRecommendations();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
           <div key={i} className="space-y-2">
            <Skeleton className="h-48 w-full" />
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  if (recommendedGames.length === 0) {
    return (
      <Alert>
        <BrainCircuit className="h-4 w-4" />
        <AlertTitle>No recommendations yet!</AlertTitle>
        <AlertDescription>
          We couldn't find any recommendations based on your history. Try exploring more games!
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {recommendedGames.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
    </div>
  );
}

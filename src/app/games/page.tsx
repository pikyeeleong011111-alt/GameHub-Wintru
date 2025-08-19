'use client';

import { GameCard } from '@/components/game-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { GAMES, GENRE_ICONS, type Game } from '@/lib/data';
import { Search } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { Suspense, useMemo, useState } from 'react';

const allGenres = ['All', ...Object.keys(GENRE_ICONS)] as const;
type GenreFilter = (typeof allGenres)[number];

function GameLibrary() {
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedGenre, setSelectedGenre] = useState<GenreFilter>('All');

  const filteredGames = useMemo(() => {
    return GAMES.filter((game) => {
      const matchesGenre = selectedGenre === 'All' || game.genre === selectedGenre;
      const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesGenre && matchesSearch;
    });
  }, [searchQuery, selectedGenre]);

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">Game Library</h1>
        <p className="mt-2 text-lg text-muted-foreground">Find your next adventure.</p>
      </header>
      
      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title..."
            className="pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-2 items-center justify-center">
          {allGenres.map((genre) => {
            const Icon = genre !== 'All' ? GENRE_ICONS[genre as Game['genre']] : null;
            return (
              <Button
                key={genre}
                variant={selectedGenre === genre ? 'default' : 'secondary'}
                onClick={() => setSelectedGenre(genre)}
                className="gap-2"
              >
                {Icon && <Icon className="h-4 w-4" />}
                {genre}
              </Button>
            );
          })}
        </div>
      </div>

      {filteredGames.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h2 className="text-2xl font-bold">No Games Found</h2>
          <p className="text-muted-foreground mt-2">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}

export default function GameLibraryPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <GameLibrary />
        </Suspense>
    )
}

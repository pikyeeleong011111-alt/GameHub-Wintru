import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { GAMES, GENRE_ICONS } from '@/lib/data';
import { Star, Calendar, Code } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

type Props = {
  params: { id: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const game = GAMES.find((g) => g.id === params.id);
  if (!game) {
    return {
      title: 'Game Not Found',
    };
  }
  return {
    title: `${game.title} | GameHub Wintru`,
    description: game.description,
  };
}

export default function GameDetailPage({ params }: { params: { id: string } }) {
  const game = GAMES.find((g) => g.id === params.id);

  if (!game) {
    notFound();
  }
  
  const GenreIcon = GENRE_ICONS[game.genre];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Link href="/games" className="text-sm text-muted-foreground hover:text-foreground">&larr; Back to Library</Link>
        <h1 className="font-headline text-4xl sm:text-5xl font-bold mt-2">{game.title}</h1>
        <div className="flex items-center gap-4 mt-2">
            <Badge variant="secondary" className='flex items-center gap-2'>
                <GenreIcon className="h-4 w-4" />
                <span>{game.genre}</span>
            </Badge>
            <div className="flex items-center gap-1 text-yellow-400">
                <Star className="h-5 w-5 fill-current" />
                <span className="font-bold text-foreground">{game.rating}</span>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Carousel className="w-full">
            <CarouselContent>
              {game.galleryImages.map((src, index) => (
                <CarouselItem key={index}>
                  <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                    <Image src={src} alt={`${game.title} screenshot ${index + 1}`} fill className="object-cover" data-ai-hint="video game screenshot"/>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>
          <div className="prose prose-invert max-w-none mt-8">
            <h2 className='font-headline text-2xl font-bold'>About the Game</h2>
            <p className='text-muted-foreground'>{game.longDescription}</p>
          </div>
        </div>
        <div className="lg:col-span-1">
          <div className="bg-card p-6 rounded-lg sticky top-24">
            <div className="relative h-64 w-full mb-4 overflow-hidden rounded-md">
                <Image src={game.coverImage} alt={game.title} fill className="object-cover" data-ai-hint="video game cover" />
            </div>
            <Button size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Play Now</Button>
            <div className="mt-6 space-y-4 text-sm">
                <div className='flex justify-between items-center'>
                    <span className='text-muted-foreground flex items-center gap-2'><Code className='h-4 w-4'/>Developer</span>
                    <span className='font-medium'>{game.developer}</span>
                </div>
                <div className='flex justify-between items-center'>
                    <span className='text-muted-foreground flex items-center gap-2'><Calendar className='h-4 w-4'/>Release Date</span>
                    <span className='font-medium'>{game.releaseDate}</span>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
    return GAMES.map((game) => ({
      id: game.id,
    }));
}

import type { Game } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from './ui/carousel';
import { Card, CardContent } from './ui/card';

interface FeaturedCarouselProps {
  games: Game[];
}

export function FeaturedCarousel({ games }: FeaturedCarouselProps) {
  return (
    <Carousel
      opts={{
        align: 'start',
        loop: true,
      }}
      className="w-full"
    >
      <CarouselContent>
        {games.map((game) => (
          <CarouselItem key={game.id}>
            <div className="p-1">
              <Card className="overflow-hidden">
                <CardContent className="relative flex aspect-video items-end justify-start p-0">
                  <Image
                    src={game.galleryImages[0]}
                    alt={game.title}
                    fill
                    className="object-cover brightness-50"
                    data-ai-hint="video game screenshot"
                  />
                  <div className="relative z-10 p-8 text-white space-y-4 max-w-2xl">
                    <Badge className="bg-primary/80 text-primary-foreground border-none">{game.genre}</Badge>
                    <h2 className="font-headline text-5xl font-bold leading-tight drop-shadow-lg">
                      {game.title}
                    </h2>
                    <p className="text-lg text-white/90 drop-shadow-md">
                      {game.description}
                    </p>
                    <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                      <Link href={`/games/${game.id}`}>Download Wintru</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="left-4" />
      <CarouselNext className="right-4" />
    </Carousel>
  );
}

import { FeaturedCarousel } from "@/components/featured-carousel";
import { GameCard } from "@/components/game-card";
import { Recommendations } from "@/components/recommendations";
import { Button } from "@/components/ui/button";
import { GAMES } from "@/lib/data";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

export default function Home() {
  const featuredGames = GAMES.filter((game) => game.featured);
  const regularGames = GAMES.slice(0, 8);

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-12">
        <h1 className="font-headline text-4xl font-bold mb-6 text-center tracking-tighter sm:text-5xl md:text-6xl">Featured Games</h1>
        <FeaturedCarousel games={featuredGames} />
      </section>

      <section className="mb-12">
        <h2 className="font-headline text-3xl font-bold mb-6 border-b-2 border-primary pb-2">Recommended For You</h2>
        <Suspense fallback={<p>Loading recommendations...</p>}>
          <Recommendations />
        </Suspense>
      </section>

      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-headline text-3xl font-bold border-b-2 border-primary pb-2">Explore Our Library</h2>
          <Button asChild variant="ghost">
            <Link href="/games">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {regularGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>
    </div>
  );
}

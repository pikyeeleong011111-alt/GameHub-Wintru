import { GameCard } from "@/components/game-card";
import { Button } from "@/components/ui/button";
import { GAMES } from "@/lib/data";
import { ArrowRight, Cpu, Gamepad2, Blocks } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const featuredGames = GAMES.slice(0, 4);

  const features = [
    {
      icon: <Cpu className="h-10 w-10 text-primary" />,
      title: "Powerful Backend",
      description: "Our robust infrastructure ensures seamless, scalable, and low-latency gaming experiences for millions of players worldwide."
    },
    {
      icon: <Gamepad2 className="h-10 w-10 text-primary" />,
      title: "Cross-Platform SDK",
      description: "Easily integrate your games with our SDK to support PC, console, and mobile platforms with a unified codebase."
    },
    {
      icon: <Blocks className="h-10 w-10 text-primary" />,
      title: "Developer Tools",
      description: "A comprehensive suite of tools for analytics, live ops, and player engagement to help your game succeed."
    }
  ];

  return (
    <div className="flex flex-col">
      <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-center text-white">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <Image src="https://placehold.co/1920x1080.png" alt="VPOWER Platform" fill className="object-cover" data-ai-hint="abstract technology" />
        <div className="relative z-20 container mx-auto px-4 py-8">
          <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter drop-shadow-2xl">
            Vpower777 Online Casino in Papua New Guinea | Best PNG Slots & Free Spins
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-white/90 drop-shadow-xl">
            Discover Vpower777 Online Casino in Papua New Guinea. Best PNG slots, free spins, secure deposits, and mobile-friendly gaming for local players.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="#">Get Started</Link>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <Link href="#">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-4xl font-bold">The VPOWER Platform</h2>
            <p className="mt-2 text-lg text-muted-foreground">Everything you need to build, launch, and grow your game.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-card p-8 rounded-lg text-center">
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h3 className="font-headline text-2xl font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="font-headline text-4xl font-bold">Featured Games on VPOWER</h2>
            <Button asChild variant="ghost">
              <Link href="/games">
                Explore All <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredGames.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

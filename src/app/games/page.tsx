import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Gamepad2, Trophy, Tv, Users, LandPlot, Puzzle, Sprout, HeartHandshake } from "lucide-react";

export default function GamesPage() {
    const gameCategories = [
        {
            icon: <Puzzle className="h-8 w-8 text-primary" />,
            title: "Slot Games",
            description: "Stunning graphics, immersive themes, multiple paylines, bonus features, and high payout potential.",
        },
        {
            icon: <Sprout className="h-8 w-8 text-primary" />,
            title: "Fishing Games",
            description: "Interactive shooting mechanics, colorful underwater worlds, and exciting jackpots.",
        },
        {
            icon: <Users className="h-8 w-8 text-primary" />,
            title: "Table Games",
            description: "Classic casino experiences like Blackjack, Roulette, and Baccarat.",
        },
        {
            icon: <Gamepad2 className="h-8 w-8 text-primary" />,
            title: "Arcade & Specialty Games",
            description: "Fun mini-games and innovative features for casual entertainment.",
        },
        {
            icon: <Tv className="h-8 w-8 text-primary" />,
            title: "Live Games",
            description: "Real-time streaming with professional live dealers for an authentic casino experience.",
        },
        {
            icon: <Trophy className="h-8 w-8 text-primary" />,
            title: "Esports Games",
            description: "Connect with the fast-growing world of Esports with popular global titles.",
        },
        {
            icon: <LandPlot className="h-8 w-8 text-primary" />,
            title: "Sports Games",
            description: "Virtual and real sports betting options for fans of football, basketball, and more.",
        }
    ];

    const whyPlayersLoveVpower = [
        "Localized experience with exclusive promotions for Papua users.",
        "Cross-platform compatibility – enjoy games on PC, iOS, and Android.",
        "Fair and secure systems that protect every transaction and spin.",
        "Lightweight performance that runs smoothly on most devices.",
        "A wide variety of games from slots and fishing to live, esports, and sports.",
    ];

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="text-center mb-12">
        <h1 className="font-headline text-5xl font-bold tracking-tighter">VPOWER Games</h1>
        <p className="mt-3 text-lg text-muted-foreground max-w-3xl mx-auto">
          The heart of our platform, offering players in Papua and around the world a complete selection of exciting, secure, and rewarding entertainment.
        </p>
      </header>

      <div className="max-w-5xl mx-auto space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gameCategories.map((category) => (
                <Card key={category.title} className="bg-card">
                    <CardHeader className="flex flex-row items-center gap-4">
                        {category.icon}
                        <CardTitle className="font-headline text-xl">{category.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{category.description}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
        
        <Card>
            <CardHeader className="flex-row items-center gap-4">
                <HeartHandshake className="h-8 w-8 text-primary" />
                <CardTitle className="font-headline text-2xl">Why Papua Players Love VPOWER Games</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
                {whyPlayersLoveVpower.map((item, index) => (
                        <div key={index} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-primary mt-1 shrink-0" />
                        <p className="text-muted-foreground">{item}</p>
                    </div>
                ))}
            </CardContent>
        </Card>

        <div className="text-center">
            <h2 className="font-headline text-3xl font-bold mb-4">Our Commitment</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                VPOWER continues to expand its game library to bring more choices, better graphics, and innovative features. Every game is designed with three principles in mind: fun, fairness, and trust.
            </p>
        </div>

        <div className="text-center bg-primary/10 p-8 rounded-lg">
            <p className="text-xl font-semibold">
            ✨ With VPOWER Games, you don’t just play—you enjoy an entire world of entertainment, rewards, and community.
            </p>
        </div>

      </div>
    </div>
  );
}

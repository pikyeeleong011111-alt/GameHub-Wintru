import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Gamepad2, Globe, HelpCircle, ShieldCheck, Star } from "lucide-react";

export default function AboutPage() {
  const whyChooseVpower = [
    {
      icon: <Globe className="h-8 w-8 text-primary" />,
      title: "Localized Experience",
      description: "VPOWER understands the needs of Papua players, offering a smooth platform with local-friendly options and exclusive promotions.",
    },
    {
        icon: <ShieldCheck className="h-8 w-8 text-primary" />,
        title: "Safe & Reliable",
        description: "Player security is always our top priority. All transactions and personal data are fully protected with advanced encryption technology.",
    },
    {
        icon: <Gamepad2 className="h-8 w-8 text-primary" />,
        title: "Fast Deposit & Withdrawal",
        description: "With optimized systems, Papua users can enjoy quick and hassle-free financial transactions.",
    },
    {
        icon: <HelpCircle className="h-8 w-8 text-primary" />,
        title: "24/7 Customer Support",
        description: "Our support team is always ready to assist you in real time, ensuring every player has a worry-free experience.",
    }
  ];

  const games = [
    "Classic Slots – fun, simple, and rewarding.",
    "Fishing Games – an all-time favorite for Papua players, combining skill and luck.",
    "Table Games – such as Roulette, Blackjack, and Baccarat for those who love strategy.",
    "Arcade & Specialty Games – unique experiences designed to keep players entertained for hours.",
  ];

  return (
    <div>
        <section className="bg-secondary py-20">
            <div className="container mx-auto px-4 text-center">
                <h1 className="font-headline text-5xl font-bold tracking-tighter">About VPOWER</h1>
                <p className="mt-3 text-xl text-muted-foreground max-w-3xl mx-auto">
                VPOWER is one of the leading names in online entertainment and gaming, offering players an exciting, secure, and rewarding experience.
                </p>
            </div>
        </section>

        <section className="py-16">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto space-y-12">
                    <div>
                        <h2 className="font-headline text-3xl font-bold text-center mb-8">Why Papua Players Choose VPOWER</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {whyChooseVpower.map((item) => (
                                <Card key={item.title} className="bg-card">
                                    <CardHeader className="flex flex-row items-center gap-4">
                                        {item.icon}
                                        <CardTitle className="font-headline text-xl">{item.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-muted-foreground">{item.description}</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h2 className="font-headline text-3xl font-bold text-center mb-8">Our Games</h2>
                        <Card>
                            <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                                {games.map((game, index) => (
                                    <div key={index} className="flex items-start gap-3">
                                        <Star className="h-5 w-5 text-primary mt-1 shrink-0" />
                                        <p className="text-muted-foreground">{game}</p>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </div>

                    <div className="text-center">
                        <h2 className="font-headline text-3xl font-bold mb-4">Our Mission</h2>
                        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                        VPOWER’s mission is to create a platform that combines trust, innovation, and entertainment. We want every player in Papua to feel like they are part of a global gaming community, while also enjoying special features and offers designed just for them.
                        </p>
                    </div>

                    <div className="text-center">
                        <h2 className="font-headline text-3xl font-bold mb-4">Global Brand, Local Focus</h2>
                        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                        While VPOWER is trusted worldwide, we always give special attention to each region. For Papua players, that means exclusive bonuses, a smooth gaming environment, and a community to play with.
                        </p>
                    </div>

                    <div className="text-center bg-primary/10 p-8 rounded-lg">
                        <p className="text-xl font-semibold">
                        ✨ With VPOWER, you are not just playing a game—you are joining a global family of players who value fun, fairness, and rewards. Whether you are new or experienced, VPOWER is here to make every moment unforgettable.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    </div>
  );
}

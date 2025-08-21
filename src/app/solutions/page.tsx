import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Gamepad2, Globe, Rocket, ShieldCheck, TabletSmartphone, CheckCircle } from "lucide-react";

export default function SolutionsPage() {
    const gamingSolutions = [
      "Slot Games – engaging, dynamic, and packed with features.",
      "Fishing Games – a favorite in Asia and Papua, combining skill and excitement.",
      "Classic Table Games – including Blackjack, Roulette, and Baccarat for strategic players.",
      "Arcade & Specialty Games – fresh experiences to keep players entertained.",
    ];

    const securitySolutions = [
        "Advanced data encryption for protecting personal information.",
        "Reliable transaction systems for fast and secure deposits and withdrawals.",
        "Strict fair-play algorithms that guarantee transparency and trust.",
    ];

    const platformSolutions = [
        "Optimized PC software for a stable desktop experience.",
        "Seamless iOS and Android apps with lightweight performance.",
        "Continuous updates to ensure compatibility with the latest devices.",
    ];

    const businessSolutions = [
        "White-label gaming solutions for new businesses.",
        "Customizable platforms that adapt to local markets like Papua.",
        "Marketing and SEO support to help partners expand their reach.",
        "24/7 technical support to ensure smooth operations.",
    ];

    const localizationSolutions = [
        "Support for local payment methods to make deposits and withdrawals easy.",
        "Exclusive promotions and bonuses designed for Papua players.",
        "Multilingual customer support, available 24/7, to assist users anytime.",
    ]

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="text-center mb-12">
        <h1 className="font-headline text-5xl font-bold tracking-tighter">VPOWER Solutions</h1>
        <p className="mt-3 text-lg text-muted-foreground max-w-3xl mx-auto">
          At VPOWER, we are more than just an online entertainment platform—we are a complete solutions provider for players and partners who demand innovation, security, and reliability. Our goal is to deliver a world-class experience that is tailored to the unique needs of every market, including our growing community in Papua.
        </p>
      </header>

      <div className="max-w-5xl mx-auto space-y-12">
        <Card>
            <CardHeader className="flex-row items-center gap-4">
                <Gamepad2 className="h-8 w-8 text-primary" />
                <CardTitle className="font-headline text-2xl">Comprehensive Gaming Solutions</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="mb-4 text-muted-foreground">VPOWER offers a wide range of gaming solutions designed to meet the diverse preferences of players. Every game is developed with the player in mind, ensuring smooth performance across PC, iOS, and Android devices.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
                    {gamingSolutions.map((item, index) => (
                        <div key={index} className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-primary mt-1 shrink-0" />
                            <p className="text-muted-foreground">{item}</p>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-8">
            <Card>
                <CardHeader className="flex-row items-center gap-4">
                    <ShieldCheck className="h-8 w-8 text-primary" />
                    <CardTitle className="font-headline text-2xl">Security & Reliability</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    {securitySolutions.map((item, index) => (
                         <div key={index} className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-primary mt-1 shrink-0" />
                            <p className="text-muted-foreground">{item}</p>
                        </div>
                    ))}
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex-row items-center gap-4">
                    <TabletSmartphone className="h-8 w-8 text-primary" />
                    <CardTitle className="font-headline text-2xl">Cross-Platform Technology</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    {platformSolutions.map((item, index) => (
                         <div key={index} className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-primary mt-1 shrink-0" />
                            <p className="text-muted-foreground">{item}</p>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>

        <Card>
            <CardHeader className="flex-row items-center gap-4">
                <DollarSign className="h-8 w-8 text-primary" />
                <CardTitle className="font-headline text-2xl">Business & Partnership Solutions</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="mb-4 text-muted-foreground">VPOWER is not only for players but also for partners and operators who want to grow in the online entertainment industry.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
                    {businessSolutions.map((item, index) => (
                        <div key={index} className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-primary mt-1 shrink-0" />
                            <p className="text-muted-foreground">{item}</p>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader className="flex-row items-center gap-4">
                <Globe className="h-8 w-8 text-primary" />
                <CardTitle className="font-headline text-2xl">Localized Solutions for Papua</CardTitle>
            </CardHeader>
            <CardContent>
                 <p className="mb-4 text-muted-foreground">We know that every region is unique, which is why VPOWER creates localized experiences for Papua users.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
                    {localizationSolutions.map((item, index) => (
                        <div key={index} className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-primary mt-1 shrink-0" />
                            <p className="text-muted-foreground">{item}</p>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>

        <div className="text-center">
            <h2 className="font-headline text-3xl font-bold mb-4">Our Commitment</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            VPOWER Solutions are built on three pillars: Innovation, Security, and Growth. We are committed to creating a platform that not only entertains but also empowers players and partners worldwide. From exciting games to business-ready infrastructure, VPOWER is the complete solution for online entertainment in Papua and across the globe.
            </p>
        </div>

        <div className="text-center bg-primary/10 p-8 rounded-lg">
            <p className="text-xl font-semibold">
            ✨ With VPOWER Solutions, you’re not just choosing a platform—you’re choosing a future of trust, opportunity, and endless entertainment.
            </p>
        </div>

      </div>
    </div>
  );
}

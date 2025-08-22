import { GameCard } from "@/components/game-card";
import { Button } from "@/components/ui/button";
import { GAMES } from "@/lib/data";
import { ArrowRight, Cpu, Gamepad2, Blocks, CheckCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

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

  const faqItems = [
    {
      question: "What is VPOWER?",
      answer: "VPOWER is a trusted online gaming and entertainment platform offering a wide range of games including slots, fishing, table games, live dealer games, esports, and sports betting."
    },
    {
      question: "How long has VPOWER been in operation?",
      answer: "VPOWER has been serving players worldwide for several years, building a strong reputation for innovation, security, and player satisfaction."
    },
    {
      question: "Does VPOWER have international partnerships?",
      answer: "Yes. VPOWER has partnerships and collaborations with multiple countries, making it a truly global platform while also focusing on local markets like Papua."
    },
    {
      question: "Is VPOWER available in Papua?",
      answer: "Yes. VPOWER is officially available for players in Papua, offering localized services, promotions, and customer support."
    },
    {
      question: "What makes VPOWER popular in Papua?",
      answer: "Papua players enjoy VPOWER because of its wide variety of games, secure systems, local-friendly promotions, and fast deposit/withdrawal options."
    },
    {
      question: "Does VPOWER support multiple countries?",
      answer: "Yes. VPOWER is a global platform trusted in different countries across Asia and beyond."
    },
    {
      question: "How secure is VPOWER?",
      answer: "VPOWER uses advanced encryption technology and fair-play systems to ensure the safety of personal data, transactions, and game results."
    },
    {
      question: "What types of games are featured on VPOWER?",
      answer: "VPOWER offers slot games, fishing games, table games, arcade, live dealer games, esports, and sports betting."
    },
    {
      question: "Does VPOWER provide customer support?",
      answer: "Yes. VPOWER provides 24/7 customer support with professional and friendly service."
    },
    {
      question: "Is VPOWER customer service good?",
      answer: "Players consistently praise VPOWER’s customer service for being responsive, helpful, and available around the clock."
    },
    {
      question: "Can Papua players deposit and withdraw easily?",
      answer: "Yes. VPOWER supports fast and secure transactions with methods suitable for Papua users."
    },
    {
      question: "Is VPOWER a licensed platform?",
      answer: "Yes. VPOWER operates under proper licensing and adheres to strict regulations to ensure fairness and transparency."
    },
    {
      question: "Does VPOWER have a history in Papua?",
      answer: "Yes. VPOWER has been active in Papua for years, creating a strong and trusted community of local players."
    },
    {
      question: "Does VPOWER offer promotions for Papua players?",
      answer: "Yes. There are exclusive bonuses and seasonal promotions designed specifically for Papua players."
    },
    {
      question: "Can I play VPOWER games on mobile?",
      answer: "Yes. VPOWER is available on PC, iOS, and Android, ensuring a smooth cross-platform gaming experience."
    },
    {
      question: "What makes VPOWER different from other platforms?",
      answer: "VPOWER stands out because of its global partnerships, localized services, secure systems, and wide range of games."
    },
    {
      question: "Does VPOWER promote responsible gaming?",
      answer: "Yes. VPOWER is committed to responsible gaming practices, ensuring players can enjoy entertainment in a safe and healthy way."
    },
    {
      question: "Are VPOWER games fair?",
      answer: "Yes. All games on VPOWER are built with transparent algorithms and undergo strict testing to guarantee fair play."
    },
    {
      question: "How often does VPOWER update its games?",
      answer: "VPOWER regularly updates its library with new games and features to keep the experience fresh and exciting."
    },
    {
      question: "Why should Papua players trust VPOWER?",
      answer: "Because VPOWER combines years of history, global recognition, secure technology, and localized care, making it one of the most reliable platforms in Papua."
    }
  ];

  const featuredGamesDetails = [
    "Slot Games: From classic reels to modern video slots with incredible graphics and bonus features.",
    "Fishing Games: A favorite among Papua players, combining fun, skill, and opportunities to win big.",
    "Table Games: Blackjack, Roulette, Baccarat, and more for those who love the strategy of casino classics.",
    "Arcade & Specialty Games: Unique titles that bring a fresh and casual style of entertainment.",
    "Live Dealer Games: Experience the thrill of a real casino with professional dealers in real time.",
    "Esports Games: Connect with the fast-growing world of esports, where competition and community meet.",
    "Sports Games: From football to basketball, enjoy betting and interactive sports entertainment."
  ];

  const whyPlayersLoveVpower = [
    "Localized Experience: Exclusive promotions and rewards tailored for Papua users.",
    "Cross-Platform Play: Smooth performance on PC, iOS, and Android devices.",
    "Security First: Advanced encryption and reliable systems keep every transaction safe.",
    "Fair Play: Transparent algorithms ensure fairness and trust in every spin and every game.",
    "Community & Support: 24/7 multilingual support and a growing community of Papua players."
  ];

  return (
    <div className="flex flex-col">
      <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-center text-white">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <Image src="https://res.cloudinary.com/ddoewyjwc/image/upload/v1755681300/raw_zfy6qo.png" alt="VPOWER Platform" fill className="object-cover" data-ai-hint="abstract technology" />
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
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-headline text-4xl font-bold">Featured Games on VPOWER</h2>
            <Button asChild variant="ghost">
              <Link href="/games">
                Explore All <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="max-w-4xl mx-auto text-muted-foreground space-y-8 mb-12">
            <p>
              The Featured Games on VPOWER showcase the very best of what our platform has to offer. For players in Papua, this is the perfect place to discover the most popular, exciting, and rewarding games available today. At VPOWER, we are committed to providing not only a wide selection of games but also a safe, fair, and enjoyable environment that makes every moment entertaining.
            </p>
            <p>
              Our featured section highlights titles that have been carefully chosen based on player feedback, popularity, and overall quality. Whether you are new to gaming or an experienced player, the Featured Games on VPOWER give you direct access to the titles that deliver the most fun and the biggest rewards.
            </p>

            <div>
              <h3 className="font-headline text-2xl font-bold mb-4 text-foreground">🎮 A Variety of Featured Games</h3>
              <p className="mb-4">On VPOWER, players in Papua can enjoy a diverse range of featured games:</p>
              <div className="space-y-2">
                {featuredGamesDetails.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-1 shrink-0" />
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>

             <div>
                <h3 className="font-headline text-2xl font-bold mb-4 text-foreground">🌟 Why Papua Players Love VPOWER Featured Games</h3>
                <div className="space-y-2">
                    {whyPlayersLoveVpower.map((item, index) => (
                        <div key={index} className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-primary mt-1 shrink-0" />
                            <p>{item}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div>
              <h3 className="font-headline text-2xl font-bold mb-4 text-foreground">🚀 Always Updated with New Titles</h3>
              <p>
              One of the things that makes the Featured Games on VPOWER so exciting is that the list is always updated. Our developers constantly add new games, improve existing ones, and introduce seasonal events to keep the platform fresh and dynamic. Papua players never have to worry about running out of choices—there is always something new to explore.
              </p>
            </div>

            <div>
                <h3 className="font-headline text-2xl font-bold mb-4 text-foreground">✅ Trusted by Papua Players</h3>
                <p>
                The Featured Games on VPOWER are more than just entertainment—they are a trusted selection of games that represent our commitment to quality, security, and fairness. Thousands of players in Papua choose VPOWER every day because they know that the platform is designed for them, with reliability and fun at its core.
                </p>
            </div>

            <div className="text-center bg-primary/10 p-6 rounded-lg">
                <p className="text-lg font-semibold text-foreground">
                ✨ With the Featured Games on VPOWER, you are not just playing—you are joining a global community of gamers while enjoying a platform built with Papua players in mind. From slots and fishing to live dealers, esports, and sports betting, the VPOWER featured section is your gateway to endless entertainment, big rewards, and unforgettable experiences.
                </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredGames.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-4xl font-bold">Frequently Asked Questions</h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Find answers to common questions about VPOWER.
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {faqItems.map((item, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </div>
  );
}

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Megaphone, ShieldCheck } from "lucide-react";

export default function SolutionsPage() {
    const solutions = [
        {
          icon: <DollarSign className="h-8 w-8 text-primary" />,
          title: "Monetization",
          description: "Flexible monetization models including in-app purchases, subscriptions, and advertising to maximize your revenue."
        },
        {
          icon: <Megaphone className="h-8 w-8 text-primary" />,
          title: "Player Engagement",
          description: "Tools for live events, leaderboards, and social features to keep your community active and engaged."
        },
        {
          icon: <ShieldCheck className="h-8 w-8 text-primary" />,
          title: "Security & Anti-Cheat",
          description: "Protect your game's integrity and your players' experience with our robust security and anti-cheat solutions."
        }
      ];

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="text-center mb-12">
        <h1 className="font-headline text-5xl font-bold tracking-tighter">Solutions for Your Success</h1>
        <p className="mt-3 text-xl text-muted-foreground max-w-3xl mx-auto">
          Tailored solutions to address the biggest challenges in game development and publishing.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {solutions.map((solution, index) => (
            <Card key={index} className="text-center">
                <CardHeader>
                    <div className="p-4 bg-secondary inline-block rounded-full mx-auto">
                        {solution.icon}
                    </div>
                </CardHeader>
                <CardContent>
                    <CardTitle className="font-headline text-2xl mb-2">{solution.title}</CardTitle>
                    <p className="text-muted-foreground">{solution.description}</p>
                </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
}

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cpu, Blocks, BarChart3 } from "lucide-react";

export default function PlatformPage() {
  const platformFeatures = [
    {
      icon: <Cpu className="h-10 w-10 text-primary" />,
      title: "Powerful Backend",
      description: "Our robust infrastructure ensures seamless, scalable, and low-latency gaming experiences for millions of players worldwide."
    },
    {
      icon: <Blocks className="h-10 w-10 text-primary" />,
      title: "Cross-Platform SDK",
      description: "Easily integrate your games with our SDK to support PC, console, and mobile platforms with a unified codebase."
    },
    {
      icon: <BarChart3 className="h-10 w-10 text-primary" />,
      title: "Advanced Analytics",
      description: "Gain deep insights into player behavior, game performance, and monetization with our comprehensive analytics suite."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="text-center mb-12">
        <h1 className="font-headline text-5xl font-bold tracking-tighter">The VPOWER Platform</h1>
        <p className="mt-3 text-xl text-muted-foreground max-w-3xl mx-auto">
          The all-in-one solution to build, launch, and scale your games to a global audience.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {platformFeatures.map((feature, index) => (
          <Card key={index} className="bg-secondary/50">
            <CardHeader>
              <div className="flex justify-center mb-4">{feature.icon}</div>
              <CardTitle className="text-center font-headline text-2xl">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-center">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

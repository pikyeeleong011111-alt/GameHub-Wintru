import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Book, Code, Waypoints } from "lucide-react";
import Link from "next/link";

export default function DevelopersPage() {
    const resources = [
        {
          icon: <Book className="h-8 w-8 text-primary" />,
          title: "Documentation",
          description: "Comprehensive guides and tutorials to get you started with the VPOWER SDK and services.",
          href: "#",
        },
        {
          icon: <Code className="h-8 w-8 text-primary" />,
          title: "API Reference",
          description: "Detailed information on all available classes, functions, and types in our API.",
          href: "#",
        },
        {
          icon: <Waypoints className="h-8 w-8 text-primary" />,
          title: "Developer Roadmap",
          description: "See what we're working on and what's coming next for the VPOWER platform.",
          href: "#",
        },
      ];

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="text-center mb-12">
        <h1 className="font-headline text-5xl font-bold tracking-tighter">Developer Center</h1>
        <p className="mt-3 text-xl text-muted-foreground max-w-3xl mx-auto">
          All the resources you need to build amazing games on VPOWER.
        </p>
        <div className="mt-6">
            <Button size="lg">Get Started with the SDK</Button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {resources.map((resource) => (
            <Link key={resource.title} href={resource.href} className="block group">
                <Card className="h-full transition-all duration-300 hover:border-primary hover:-translate-y-1">
                    <CardHeader className="flex-row gap-4 items-center">
                        {resource.icon}
                        <div>
                            <CardTitle className="font-headline">{resource.title}</CardTitle>
                            <CardDescription className="mt-1">{resource.description}</CardDescription>
                        </div>
                    </CardHeader>
                </Card>
            </Link>
        ))}
      </div>
    </div>
  );
}

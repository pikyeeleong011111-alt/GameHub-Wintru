import Image from "next/image";

export default function AboutPage() {
  return (
    <div>
        <section className="bg-secondary py-20">
            <div className="container mx-auto px-4 text-center">
                <h1 className="font-headline text-5xl font-bold tracking-tighter">About VPOWER</h1>
                <p className="mt-3 text-xl text-muted-foreground max-w-3xl mx-auto">
                    We are on a mission to empower game creators and push the boundaries of interactive entertainment.
                </p>
            </div>
        </section>

        <section className="py-16">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="font-headline text-3xl font-bold mb-4">Our Story</h2>
                        <p className="text-muted-foreground space-y-4">
                            <span>Founded in 2020 by a team of veteran game developers and platform engineers, VPOWER was born from a shared passion for gaming and a belief that creators deserve better tools. We saw the challenges developers faced in building, launching, and scaling their games, and we set out to build the platform we always wished we had.</span>
                            <span>Today, VPOWER is a leading global platform, providing the cutting-edge technology that powers some of the world's most beloved games.</span>
                        </p>
                    </div>
                    <div className="relative aspect-video rounded-lg overflow-hidden">
                        <Image src="https://placehold.co/600x400.png" alt="VPOWER Team" fill className="object-cover" data-ai-hint="team business" />
                    </div>
                </div>
            </div>
        </section>
    </div>
  );
}

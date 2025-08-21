import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Gamepad2, Globe, ShieldCheck, TabletSmartphone } from "lucide-react";

export default function PlatformPage() {

    const gamingPlatform = [
        "Slot Games – exciting, feature-rich, and highly rewarding.",
        "Fishing Games – an all-time favorite in Asia and Papua, blending skill and luck.",
        "Table Games – classic Blackjack, Roulette, Baccarat, and more for strategic players.",
        "Arcade & Specialty Games – unique experiences designed for long-term fun.",
    ];

    const securityPlatform = [
        "Advanced encryption to protect personal and financial data.",
        "Reliable transaction systems for fast deposits and withdrawals.",
        "Fair-play algorithms that ensure transparency and equal chances for all players.",
    ];

    const crossDevice = [
        "PC (Windows) – optimized software for powerful performance.",
        "iOS devices – easy installation with step-by-step support.",
        "Android (APK) – lightweight, secure, and hassle-free.",
    ];

    const localized = [
        "Local-friendly payment methods for fast and secure transactions.",
        "Exclusive promotions and rewards tailored to the Papua community.",
        "24/7 multilingual support, ensuring players always get assistance in real time.",
    ];

    const whyChoose = [
        "A comprehensive entertainment hub with diverse games.",
        "Top-level security and transparency for peace of mind.",
        "Lightweight and user-friendly design that works on most devices.",
        "Specially customized for the Papua market while maintaining international standards.",
    ]

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="text-center mb-12">
        <h1 className="font-headline text-5xl font-bold tracking-tighter">The VPOWER Platform</h1>
        <p className="mt-3 text-lg text-muted-foreground max-w-3xl mx-auto">
        The VPOWER Platform is a world-class online gaming and entertainment system designed to deliver innovation, security, and excitement to players worldwide, with a special focus on our fast-growing community in Papua. Built with cutting-edge technology and years of expertise, the VPOWER Platform provides a smooth, reliable, and immersive gaming experience across multiple devices, including PC, iOS, and Android.
        </p>
      </header>
      
      <div className="max-w-5xl mx-auto space-y-12">

        <Card>
            <CardHeader className="flex-row items-center gap-4">
                <Gamepad2 className="h-8 w-8 text-primary" />
                <CardTitle className="font-headline text-2xl">All-in-One Gaming Platform</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="mb-4 text-muted-foreground">The VPOWER Platform offers a wide variety of popular and engaging games to suit every player’s taste:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
                    {gamingPlatform.map((item, index) => (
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
                    <CardTitle className="font-headline text-2xl">Secure & Trusted Platform</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    {securityPlatform.map((item, index) => (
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
                    <CardTitle className="font-headline text-2xl">Cross-Device Flexibility</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    {crossDevice.map((item, index) => (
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
                <Globe className="h-8 w-8 text-primary" />
                <CardTitle className="font-headline text-2xl">Localized for Papua Players</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
                {localized.map((item, index) => (
                        <div key={index} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-primary mt-1 shrink-0" />
                        <p className="text-muted-foreground">{item}</p>
                    </div>
                ))}
            </CardContent>
        </Card>

        <Card>
            <CardHeader className="flex-row items-center gap-4">
                <CheckCircle className="h-8 w-8 text-primary" />
                <CardTitle className="font-headline text-2xl">Why Choose VPOWER Platform?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
                {whyChoose.map((item, index) => (
                        <div key={index} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-primary mt-1 shrink-0" />
                        <p className="text-muted-foreground">{item}</p>
                    </div>
                ))}
            </CardContent>
        </Card>

        <div className="text-center bg-primary/10 p-8 rounded-lg">
            <p className="text-xl font-semibold">
            ✨ With the VPOWER Platform, you’re not just joining a game—you’re joining a global community built on trust, innovation, and unforgettable experiences. Whether you are a new player or a gaming enthusiast, VPOWER is here to make every moment exciting.
            </p>
        </div>

      </div>
    </div>
  );
}

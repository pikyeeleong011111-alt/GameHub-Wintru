import { Gamepad2 } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t bg-secondary">
      <div className="container py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-2 col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-2">
              <Gamepad2 className="h-6 w-6 text-primary" />
              <span className="font-bold font-headline text-xl">VPOWER</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Powering the next generation of gaming.
            </p>
          </div>
          <div>
            <h4 className="font-headline font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">SDK</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Analytics</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Live Ops</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Pricing</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-headline font-semibold mb-4">Developers</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Documentation</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">API Reference</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Support</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Status</Link></li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1">
            <h4 className="font-headline font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">About Us</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Careers</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Press</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} VPOWER, Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

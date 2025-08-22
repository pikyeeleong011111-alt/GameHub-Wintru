
'use client';

import Link from 'next/link';
import { Button } from './ui/button';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Gamepad2, Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import * as SheetPrimitive from "@radix-ui/react-dialog"
import React, { useEffect, useState } from 'react';

const navLinks = [
  { href: "/games", label: "Games" },
  { href: "/platform", label: "Platform" },
  { href: "/solutions", label: "Solutions" },
  { href: "/developers", label: "Developers" },
  { href: "/about", label: "About Us" },
];

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(false);
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])


  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <div className="mr-4 flex items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="font-bold font-headline text-lg">VPOWER</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "transition-colors hover:text-primary",
                  pathname === link.href ? "text-primary" : "text-muted-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <div className="hidden md:flex items-center space-x-2">
            <Button variant="ghost">Log In</Button>
            <Button>Sign Up</Button>
          </div>
          <div className="md:hidden">
            {isClient ? (
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                  <SheetTrigger asChild>
                      <Button variant="outline" size="icon">
                          <Menu className="h-4 w-4" />
                          <span className="sr-only">Open menu</span>
                      </Button>
                  </SheetTrigger>
                  <SheetContent side="left">
                      <SheetPrimitive.Title className="sr-only">Menu</SheetPrimitive.Title>
                      <SheetPrimitive.Description className="sr-only">
                          Site navigation
                      </SheetPrimitive.Description>
                      <div className="flex flex-col gap-4 py-4">
                          <Link href="/" className="mb-4 flex items-center space-x-2" onClick={() => setIsOpen(false)}>
                              <span className="font-bold font-headline text-lg">VPOWER</span>
                          </Link>
                          <nav className="flex flex-col gap-4">
                              {navLinks.map((link) => (
                              <Link
                                  key={link.href}
                                  href={link.href}
                                  onClick={() => setIsOpen(false)}
                                  className={cn(
                                  "text-lg",
                                  pathname === link.href ? "text-primary font-semibold" : "text-muted-foreground"
                                  )}
                              >
                                  {link.label}
                              </Link>
                              ))}
                          </nav>
                          <div className="mt-auto flex flex-col gap-2 pt-4">
                              <Button variant="ghost" onClick={() => setIsOpen(false)}>Log In</Button>
                              <Button onClick={() => setIsOpen(false)}>Sign Up</Button>
                          </div>
                      </div>
                  </SheetContent>
              </Sheet>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}

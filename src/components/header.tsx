'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Bell, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { navLinks } from '@/lib/data';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isScrolled ? 'bg-background/80 backdrop-blur-sm' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-8 flex items-center justify-between h-16 md:h-20">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-2xl md:text-3xl font-bold text-primary">
            HarshFlix
          </Link>
          <nav className="hidden md:flex items-center gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="hidden md:inline-flex">
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="hidden md:inline-flex">
            <Bell className="h-5 w-5" />
          </Button>
          <Avatar className="h-8 w-8 hidden md:block">
            <AvatarImage src="https://placehold.co/40x40/E50914/FFFFFF" alt="@harsh" data-ai-hint="male avatar" />
            <AvatarFallback>HV</AvatarFallback>
          </Avatar>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[250px] bg-background">
                <div className="flex flex-col items-start gap-6 p-6">
                    <Link href="/" className="text-2xl font-bold text-primary" onClick={() => setOpen(false)}>
                        HarshFlix
                    </Link>
                    <nav className="flex flex-col gap-4">
                        {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-lg font-medium text-foreground/80 hover:text-foreground transition-colors"
                            onClick={() => setOpen(false)}
                        >
                            {link.name}
                        </Link>
                        ))}
                    </nav>
                     <div className="flex items-center gap-4 mt-4">
                        <Button variant="ghost" size="icon">
                            <Search className="h-5 w-5" />
                        </Button>
                        <Button variant="ghost" size="icon">
                            <Bell className="h-5 w-5" />
                        </Button>
                        <Avatar className="h-8 w-8">
                            <AvatarImage src="https://placehold.co/40x40/E50914/FFFFFF" alt="@harsh" data-ai-hint="male avatar" />
                            <AvatarFallback>HV</AvatarFallback>
                        </Avatar>
                    </div>
                </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

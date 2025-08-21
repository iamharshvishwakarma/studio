import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { heroData } from '@/lib/data';
import { Play } from 'lucide-react';
import Image from 'next/image';

export function HeroSection() {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-start">
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-background via-background/70 to-transparent" />
      <Image
        src="https://placehold.co/1920x1080"
        alt="Hero background"
        layout="fill"
        objectFit="cover"
        className="absolute inset-0 z-0"
        data-ai-hint="abstract tech pattern"
      />

      <div className="relative z-20 container mx-auto px-4 sm:px-6 md:px-8 text-left max-w-2xl">
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
          {heroData.title}
        </h1>
        <p className="text-md md:text-lg text-foreground/80 mb-8">
          {heroData.summary}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-start gap-4">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link href={heroData.buttons[0].href}>
              <Play className="mr-2 h-5 w-5 fill-current" />
              {heroData.buttons[0].label}
            </Link>
          </Button>
          <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
            <Link href={heroData.buttons[1].href} target="_blank" rel="noopener noreferrer">
              {heroData.buttons[1].label}
            </Link>
          </Button>
          <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
            <Link href={heroData.buttons[2].href} target="_blank" rel="noopener noreferrer">
              {heroData.buttons[2].label}
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

'use client';

import Image from 'next/image';
import { Card, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';

type ProjectCardProps = {
  project: {
    id: string;
    title: string;
    subtitle: string;
    synopsis: string;
    icons: { icon: React.ElementType; label: string }[];
    image: string;
    dataAiHint: string;
    description: string;
  };
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="pl-2 group">
          <Card className="w-[220px] md:w-[280px] bg-card overflow-hidden cursor-pointer border-0 shadow-lg transform transition-transform duration-300 group-hover:scale-105 group-hover:z-10 relative">
            <Image
              src={project.image}
              alt={project.title}
              width={280}
              height={414}
              className="w-full h-auto aspect-[2/3]"
              data-ai-hint={project.dataAiHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-0 left-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <CardTitle className="text-lg font-bold">{project.title}</CardTitle>
              <p className="text-xs text-foreground/70 mt-1 line-clamp-2">{project.synopsis}</p>
            </div>
          </Card>
        </div>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px] bg-card border-border p-0">
          <div className="w-full h-64 md:h-80 relative">
            <Image src={project.image} alt={project.title} layout="fill" objectFit="cover" className="rounded-t-lg" data-ai-hint={project.dataAiHint} />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
             <div className="absolute bottom-0 left-0 p-6">
                <DialogTitle className="text-3xl font-bold">{project.title}</DialogTitle>
                <DialogDescription className="text-foreground/80 mt-1">{project.subtitle}</DialogDescription>
                 <Button className="mt-4">
                    <Play className="mr-2 h-4 w-4 fill-current"/> View Project
                </Button>
            </div>
          </div>
          <div className="p-6 pt-0">
            <p className="text-sm text-foreground/90">{project.description}</p>
            <div className="flex flex-wrap gap-2 mt-4">
              {project.icons.map((item, index) => (
                <Badge key={index} variant="secondary" className="flex items-center gap-2">
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Badge>
              ))}
            </div>
          </div>
      </DialogContent>
    </Dialog>
  );
}

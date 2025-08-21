import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

type EducationCardProps = {
  item: {
    institution: string;
    degree: string;
    period: string;
    details: string;
    image: string;
    dataAiHint: string;
  };
};

export function EducationCard({ item }: EducationCardProps) {
  return (
    <div className="pl-2 group">
      <Card className="w-[300px] md:w-[350px] bg-card overflow-hidden border-0 shadow-lg transform transition-transform duration-300 group-hover:scale-105">
        <CardHeader className="p-0">
          <Image
            src={item.image}
            alt={item.institution}
            width={350}
            height={197}
            className="w-full h-auto"
            data-ai-hint={item.dataAiHint}
          />
        </CardHeader>
        <CardContent className="p-4">
          <CardTitle className="text-md font-bold">{item.institution}</CardTitle>
          <CardDescription className="text-sm text-foreground/80">{item.degree}</CardDescription>
          <p className="text-xs text-foreground/60 mt-2">{item.period}</p>
          <p className="text-sm font-medium mt-1">{item.details}</p>
        </CardContent>
      </Card>
    </div>
  );
}

import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

type CertificationCardProps = {
  item: {
    title: string;
    image: string;
    dataAiHint: string;
  };
};

export function CertificationCard({ item }: CertificationCardProps) {
  return (
    <div className="pl-2 group">
      <Card className="w-[300px] md:w-[350px] bg-card overflow-hidden border-0 shadow-lg transform transition-transform duration-300 group-hover:scale-105">
        <CardHeader className="p-0">
          <Image
            src={item.image}
            alt={item.title}
            width={350}
            height={197}
            className="w-full h-auto"
            data-ai-hint={item.dataAiHint}
          />
        </CardHeader>
        <CardContent className="p-4">
          <CardTitle className="text-md font-bold">{item.title}</CardTitle>
        </CardContent>
      </Card>
    </div>
  );
}

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

type ContentRowProps = {
  title: string;
  children: React.ReactNode;
  className?: string;
};

export function ContentRow({ title, children, className }: ContentRowProps) {
  return (
    <section className={`py-8 md:py-6 ${className}`}>
      {title && <h2 className="text-xl md:text-2xl font-bold mb-4 px-4 sm:px-6 md:px-8">{title}</h2>}
      <Carousel
        opts={{
          align: "start",
          dragFree: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2">
          {children}
        </CarouselContent>
        <div className="hidden md:block">
            <CarouselPrevious className="absolute left-[-20px] top-1/2 -translate-y-1/2 z-10" />
            <CarouselNext className="absolute right-[-20px] top-1/2 -translate-y-1/2 z-10" />
        </div>
      </Carousel>
    </section>
  );
}

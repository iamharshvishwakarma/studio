import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';
import { ContentRow } from '@/components/content-row';
import { ProjectCard } from '@/components/project-card';
import { EducationCard } from '@/components/education-card';
import { CertificationCard } from '@/components/certification-card';
import { ProjectSuggestionModal } from '@/components/project-suggestion-modal';
import { aboutData, educationData, projectsData, skillsData, extracurricularData, certificationsData, interestsData } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CarouselItem } from '@/components/ui/carousel';
import { Icon } from '@/components/icon';

export default function Home() {
  return (
    <main className="bg-background text-foreground">
      <Header />
      <HeroSection />

      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        {/* About Section */}
        <section id="about" className="py-12 md:py-20">
          <Card className="bg-card border-0 md:border">
            <CardHeader>
              <CardTitle className="text-xl md:text-2xl font-bold">{aboutData.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/80 whitespace-pre-wrap">{aboutData.content}</p>
            </CardContent>
          </Card>
        </section>

        {/* Education Section */}
        <section id="education">
          <ContentRow title={educationData.title}>
            {educationData.items.map((item, index) => (
              <CarouselItem key={index} className="basis-auto">
                <EducationCard item={item} />
              </CarouselItem>
            ))}
          </ContentRow>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-8 md:py-12">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 px-4 sm:px-6 md:px-8">
                 <h2 className="text-xl md:text-2xl font-bold">{projectsData.title}</h2>
                 <div className="mt-4 md:mt-0">
                    <ProjectSuggestionModal />
                 </div>
            </div>
             <ContentRow title="">
                {projectsData.items.map((project) => (
                    <CarouselItem key={project.id} className="basis-auto">
                        <ProjectCard project={project} />
                    </CarouselItem>
                ))}
             </ContentRow>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-8 md:py-12">
          <h2 className="text-xl md:text-2xl font-bold mb-4 px-4 sm:px-6 md:px-8">{skillsData.title}</h2>
          {skillsData.categories.map((category, index) => (
            <ContentRow key={index} title={category.name} className="py-4 md:py-6">
              {category.skills.map((skill, skillIndex) => (
                <CarouselItem key={skillIndex} className="basis-auto">
                  <div className="pl-2">
                    <Badge variant="secondary" className="px-4 py-2 text-md whitespace-nowrap">
                      {skill}
                    </Badge>
                  </div>
                </CarouselItem>
              ))}
            </ContentRow>
          ))}
        </section>
        
        {/* Extracurricular Section */}
        <section id="extracurricular" className="py-8 md:py-12">
            <ContentRow title={extracurricularData.title}>
            {extracurricularData.items.map((item, index) => (
                <CarouselItem key={index} className="basis-auto">
                    <div className="pl-2">
                        <Card className="w-[300px] md:w-[350px] bg-card border-0">
                            <CardHeader className="flex-row items-center gap-4">
                                <Icon name={item.icon} className="w-8 h-8 text-primary"/>
                                <CardTitle>{item.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-foreground/80">{item.description}</p>
                            </CardContent>
                        </Card>
                    </div>
                </CarouselItem>
            ))}
            </ContentRow>
        </section>

        {/* Certifications Section */}
        <section id="certifications">
            <ContentRow title={certificationsData.title}>
            {certificationsData.items.map((item, index) => (
              <CarouselItem key={index} className="basis-auto">
                <CertificationCard item={item} />
              </CarouselItem>
            ))}
            </ContentRow>
        </section>

        {/* Interests Section */}
        <section id="interests" className="py-8 md:py-12">
            <ContentRow title={interestsData.title}>
            {interestsData.items.map((item, index) => (
                <CarouselItem key={index} className="basis-auto">
                    <div className="pl-2">
                        <Card className="w-[200px] bg-card border-0">
                            <CardContent className="p-4 flex flex-col items-center justify-center gap-2">
                                <Icon name={item.icon} className="w-8 h-8 text-primary"/>
                                <span className="font-semibold">{item.name}</span>
                            </CardContent>
                        </Card>
                    </div>
                </CarouselItem>
            ))}
            </ContentRow>
        </section>
        
        <footer className="text-center py-8 text-foreground/50 text-sm">
            <p>&copy; {new Date().getFullYear()} Harsh Vishwakarma. All Rights Reserved.</p>
            <p>Built with Next.js & Tailwind CSS, inspired by Netflix.</p>
        </footer>

      </div>
    </main>
  );
}

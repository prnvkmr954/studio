import { SectionWrapper } from "@/components/layout/section-wrapper";
import { professionalExperience } from "@/lib/data";
import { Briefcase } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export function Experience() {
  return (
    <SectionWrapper id="experience" title="Professional Experience" icon={Briefcase}>
      <div className="relative flex flex-col gap-8 before:absolute before:left-4 before:top-0 before:h-full before:w-0.5 before:bg-border md:before:left-1/2 md:before:-translate-x-1/2">
        {professionalExperience.map((exp, index) => (
          <div
            key={index}
            className="relative flex items-center md:justify-center"
          >
            <div
              className={`flex w-full items-start gap-6 md:w-1/2 ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="absolute left-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground md:static md:shrink-0">
                <exp.icon className="h-5 w-5" />
              </div>
              <Card className="w-full">
                <CardHeader>
                  <CardTitle className="font-headline text-xl">{exp.role}</CardTitle>
                  <CardDescription className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <span>{exp.company}</span>
                    <span className="text-xs text-muted-foreground">{exp.duration}</span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{exp.description}</p>
                </CardContent>
              </Card>
            </div>
            <div className="absolute left-4 top-4 h-8 w-8 -translate-x-1/2 rounded-full bg-background border-2 border-primary md:left-1/2 md:top-1/2 md:-translate-y-1/2" />
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

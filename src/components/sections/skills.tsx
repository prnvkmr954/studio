import { SectionWrapper } from "@/components/layout/section-wrapper";
import { skills } from "@/lib/data";
import { BrainCircuit } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function Skills() {
  return (
    <SectionWrapper id="skills" title="Technical Skillset" icon={BrainCircuit}>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {skills.map((skill, index) => (
          <div key={index} className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
                <p className="font-medium flex items-center gap-2">
                    <skill.icon className="h-5 w-5 text-primary" />
                    {skill.name}
                </p>
                <p className="text-sm text-muted-foreground">{skill.proficiency}%</p>
            </div>
            <Progress value={skill.proficiency} aria-label={`${skill.name} proficiency`} />
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

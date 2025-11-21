import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import React from "react";

interface SectionWrapperProps extends React.HTMLAttributes<HTMLElement> {
  title: string;
  icon: LucideIcon;
  children: React.ReactNode;
}

export function SectionWrapper({ title, icon: Icon, children, className, ...props }: SectionWrapperProps) {
  return (
    <section className={cn("py-16 md:py-24", className)} {...props}>
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center justify-center rounded-lg bg-primary p-3 text-primary-foreground mb-4">
            <Icon className="h-8 w-8" />
          </div>
          <h2 className="font-headline text-3xl font-bold md:text-4xl">
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}

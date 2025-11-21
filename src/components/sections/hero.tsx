import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import { getPlaceholderImage } from "@/lib/placeholder-images";
import Link from "next/link";

export function Hero() {
  const profileImage = getPlaceholderImage("pranav-kumar");

  return (
    <section id="home" className="relative h-screen min-h-[600px] w-full">
      <div className="absolute inset-0 bg-primary/20 z-10" />
      <Image
        src={getPlaceholderImage("hero-background")?.imageUrl || ''}
        alt={getPlaceholderImage("hero-background")?.description || ''}
        fill
        className="object-cover"
        priority
        data-ai-hint={getPlaceholderImage("hero-background")?.imageHint}
      />
      <div className="relative z-20 flex h-full flex-col items-center justify-center text-center text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="mb-6 animate-fade-in-up">
            {profileImage && (
              <Image
                src={profileImage.imageUrl}
                alt={profileImage.description}
                width={160}
                height={160}
                className="mx-auto rounded-full border-4 border-primary-foreground/80 object-cover shadow-2xl"
                data-ai-hint={profileImage.imageHint}
              />
            )}
          </div>
          <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Pranav Kumar Verma
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-primary-foreground/90">
            Tech Lead at Wipro with over 10 years of experience in building scalable web applications and leading high-performing engineering teams.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="#experience">
                Explore My Journey
                <ArrowDown className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

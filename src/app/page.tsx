import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Experience } from "@/components/sections/experience";
import { Community } from "@/components/sections/community";
import { Skills } from "@/components/sections/skills";
import { AiSuggester } from "@/components/sections/ai-suggester";
import { LinkedInPostSection } from "@/components/sections/linkedin-post";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Experience />
        <Community />
        <LinkedInPostSection />
        <Skills />
        <AiSuggester />
      </main>
      <Footer />
    </div>
  );
}

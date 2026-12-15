import { HeroSection } from "@/components/home/hero";
import { SkillsOverviewSection } from "@/components/home/skills-overview";
import { WorkSection } from "@/components/home/work";
import { TestimonialsSection } from "@/components/home/testimonials";
import { PresentationVideoSection } from "@/components/home/presentation-video";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PresentationVideoSection />
      <SkillsOverviewSection />
      <WorkSection />
      <TestimonialsSection />
    </>
  );
}

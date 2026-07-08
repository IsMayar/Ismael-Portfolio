import { AboutSection } from "../sections/AboutSection";
import { ContactSection } from "../sections/ContactSection";
import { HeroSection } from "../sections/HeroSection";
import { JourneySection } from "../sections/JourneySection";
import { ProjectsSection } from "../sections/ProjectsSection";
import { ServicesSection } from "../sections/ServicesSection";
import { SkillsSection } from "../sections/SkillsSection";

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ServicesSection />
      <JourneySection />
      <ContactSection />
    </main>
  );
}

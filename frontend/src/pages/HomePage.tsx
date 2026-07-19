import { motion } from "framer-motion";
import { AboutSection } from "../sections/AboutSection";
import { ContactSection } from "../sections/ContactSection";
import { HeroSection } from "../sections/HeroSection";
import { JourneySection } from "../sections/JourneySection";
import { ProjectsSection } from "../sections/ProjectsSection";
import { ServicesSection } from "../sections/ServicesSection";
import { SkillsSection } from "../sections/SkillsSection";
import { StatsSection } from "../sections/StatsSection";

export function HomePage() {
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ServicesSection />
      <JourneySection />
      <ContactSection />
    </motion.main>
  );
}

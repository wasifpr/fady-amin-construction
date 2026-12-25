import { HomeHeroWithPreloader } from "@/components/HomeClient";
import { ScrollRevealIntro } from "@/components/ScrollRevealIntro";
import { Marquee } from "@/components/Marquee";
import { AboutSection } from "@/components/AboutSection";
import { ProjectGrid } from "@/components/ProjectGrid";
import { ServicesSection } from "@/components/ServicesSection";
import { PhilosophySection } from "@/components/PhilosophySection";
import { ContactBanner } from "@/components/ContactBanner";

export default function HomePage() {
  return (
    <>
      <HomeHeroWithPreloader />
      <ScrollRevealIntro />
      <Marquee />
      <AboutSection />
      <ProjectGrid />
      <ServicesSection />
      <PhilosophySection />
      <ContactBanner />
    </>
  );
}

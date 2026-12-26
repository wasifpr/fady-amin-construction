import { HomeHeroWithPreloader } from "@/components/HomeClient";
import { Marquee } from "@/components/Marquee";
import { ScrollRevealIntro } from "@/components/ScrollRevealIntro";
import { AtelierLayers3D } from "@/components/AtelierLayers3D";
import { ServicesSection } from "@/components/ServicesSection";
import { EditorialShowcase } from "@/components/EditorialShowcase";
import { PhilosophySection } from "@/components/PhilosophySection";
import { ContactBanner } from "@/components/ContactBanner";

/**
 * Ultra-Luxury Minimal Homepage:
 * Zero raw portfolio site photos on the main page — instead showcases curated
 * editorial photography, live 2D drafting canvas, interactive 3D floating pavilion,
 * scroll-reactive 3D exploded architectural layers, and discreet access to /archive/.
 */
export default function HomePage() {
  return (
    <>
      <HomeHeroWithPreloader />
      <Marquee />
      <ScrollRevealIntro />
      <AtelierLayers3D />
      <ServicesSection />
      <EditorialShowcase />
      <PhilosophySection />
      <ContactBanner />
    </>
  );
}

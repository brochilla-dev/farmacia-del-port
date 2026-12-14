import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { OffersSection } from "@/components/OffersSection";
import { ServicesSection } from "@/components/ServicesSection";
import { SpaceSection } from "@/components/SpaceSection";
import { AboutAndTeamSection } from "@/components/AboutAndTeamSection";
import { BrandsSection } from "@/components/BrandsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <OffersSection />
        <ServicesSection />
        <SpaceSection />
        <AboutAndTeamSection />
        <BrandsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SpecialitiesSection } from "@/components/SpecialitiesSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { GallerySection } from "@/components/GallerySection";
import { AppointmentSection } from "@/components/AppointmentSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-charcoal">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SpecialitiesSection />
        <WhyChooseSection />
        <GallerySection />
        <AppointmentSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

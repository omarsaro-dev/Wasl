import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { SolutionsSection } from "@/components/SolutionsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ProcessSection } from "@/components/ProcessSection";
import { WhyWaslSection } from "@/components/WhyWaslSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1F3A]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <SolutionsSection />
        <ProjectsSection />
        <ProcessSection />
        <WhyWaslSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

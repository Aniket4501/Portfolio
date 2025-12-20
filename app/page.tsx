import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import WorkProcessSection from "@/components/WorkProcessSection";
import PortfolioSection from "@/components/PortfolioSection";
import ServicesSection from "@/components/ServicesSection";
import ClientsSection from "@/components/ClientsSection";
import TestimonialSection from "@/components/TestimonialSection";
import BlogSection from "@/components/BlogSection";
import CTASection from "@/components/CTASection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <div className="pt-20">
      <HeroSection />
      <AboutSection />
      <WorkProcessSection />
      <PortfolioSection />
      <ServicesSection />
      <ClientsSection />
      <TestimonialSection />
      <BlogSection />
      <CTASection />
      <ContactSection />
    </div>
  );
}


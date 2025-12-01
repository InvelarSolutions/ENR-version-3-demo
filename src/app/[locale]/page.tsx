import { useTranslations } from "next-intl";
import { HeroSection } from "@/components/sections/HeroSection";
import { ValuePropsSection } from "@/components/sections/ValuePropsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { CTASection } from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <>
      {/* Hero - popping out */}
      <div className="relative z-20 shadow-[0_6px_10px_-3px_rgba(0,0,0,0.1)]">
        <HeroSection />
      </div>
      {/* ValueProps - recessed (shadows facing inward) */}
      <div className="relative z-10 shadow-[inset_0_4px_6px_-1px_rgba(0,0,0,0.08),inset_0_-4px_6px_-1px_rgba(0,0,0,0.08)]">
        <ValuePropsSection />
      </div>
      {/* Services - popping out (shadows facing outward) */}
      <div className="relative z-20 shadow-[0_-6px_10px_-3px_rgba(0,0,0,0.1),0_6px_10px_-3px_rgba(0,0,0,0.1)]">
        <ServicesSection />
      </div>
      {/* HowItWorks - recessed */}
      <div className="relative z-10 shadow-[inset_0_4px_6px_-1px_rgba(0,0,0,0.08),inset_0_-4px_6px_-1px_rgba(0,0,0,0.08)]">
        <HowItWorksSection />
      </div>
      {/* Testimonials - popping out */}
      <div className="relative z-20 shadow-[0_-6px_10px_-3px_rgba(0,0,0,0.1),0_6px_10px_-3px_rgba(0,0,0,0.1)]">
        <TestimonialsSection />
      </div>
      {/* Certifications - recessed */}
      <div className="relative z-10 shadow-[inset_0_4px_6px_-1px_rgba(0,0,0,0.08),inset_0_-4px_6px_-1px_rgba(0,0,0,0.08)]">
        <CertificationsSection />
      </div>
      {/* CTA - popping out */}
      <div className="relative z-20 shadow-[0_-6px_10px_-3px_rgba(0,0,0,0.1),0_6px_10px_-3px_rgba(0,0,0,0.1)]">
        <CTASection />
      </div>
    </>
  );
}

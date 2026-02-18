import HeroSection from "@/components/HeroSection";
import WhatIsSection from "@/components/WhatIsSection";
import ModulesSection from "@/components/ModulesSection";
import BenefitsSection from "@/components/BenefitsSection";
import BonusSection from "@/components/BonusSection";
import SocialProofSection from "@/components/SocialProofSection";
import OfferSection from "@/components/OfferSection";
import FAQSection from "@/components/FAQSection";
import FooterSection from "@/components/FooterSection";
import { HOTMART_LINK } from "@/components/HeroSection";

const Index = () => {
  return (
    <div className="min-h-screen font-body">
      {/* Sticky CTA bar for mobile */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden px-4 py-3 hero-gradient border-t border-primary/30">
        <a
          href={HOTMART_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-cta btn-cta-pulse text-sm py-3 w-full block text-center"
        >
          🔓 OBTENER ACCESO INSTANTÁNEO →
        </a>
      </div>

      {/* Page sections */}
      <HeroSection />
      <WhatIsSection />
      <ModulesSection />
      <BenefitsSection />
      <BonusSection />
      <SocialProofSection />
      <OfferSection />
      <FAQSection />
      <FooterSection />

      {/* Spacer for sticky mobile bar */}
      <div className="h-16 md:hidden" />
    </div>
  );
};

export default Index;

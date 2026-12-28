import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AdvantagesAndWorkflow } from './components/AdvantagesAndWorkflow';
import { ArticlesSection } from './components/ArticlesSection';
import { BackToTop } from './components/BackToTop';
import { ClientsAndTestimonials } from './components/ClientsAndTestimonials';
import { ContactSection, type PresetLead } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { OfferRiskReversalSection } from './components/OfferRiskReversalSection';
import { ProblemAgitationSection } from './components/ProblemAgitationSection';
import { RoiCalculatorSection } from './components/RoiCalculatorSection';
import { SolutionsSection } from './components/SolutionsSection';
import { WhatsAppFloat } from './components/WhatsAppFloat';

export default function App() {
  const [presetLead, setPresetLead] = useState<PresetLead | null>(null);

  const handleNavigateContact = (message?: string) => {
    if (message) {
      setPresetLead({ message, source: 'contact_form', nonce: Date.now() });
    }
    const target = document.getElementById('kontak');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleApplyRoiToDemo = (payload: { slotInfo: string; message: string }) => {
    setPresetLead({
      slotInfo: payload.slotInfo,
      message: payload.message,
      source: 'roi_calculator',
      nonce: Date.now(),
    });
    const target = document.getElementById('form-penawaran');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-page text-default transition-colors duration-200">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-primary-solid focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Lewati ke konten utama
      </a>
      <Header onScheduleDemo={handleNavigateContact} />
      <main id="konten-utama" tabIndex={-1} className="focus:outline-none">
        <HeroSection
          onConsult={() =>
            handleNavigateContact('Saya ingin konsultasi gratis terkait sistem parkir digital.')
          }
        />
        <ProblemAgitationSection />
        <AboutSection />
        <SolutionsSection
          onRequestSolutionDemo={(solutionTitle) =>
            handleNavigateContact(`Mohon jadwalkan demo untuk solusi: ${solutionTitle}.`)
          }
        />
        <AdvantagesAndWorkflow />
        <RoiCalculatorSection onApplyToDemo={handleApplyRoiToDemo} />
        <ClientsAndTestimonials />
        <ArticlesSection />
        <OfferRiskReversalSection
          onSelectPackage={(pkgMsg) => handleNavigateContact(pkgMsg)}
        />
        <FaqSection />
        <ContactSection presetLead={presetLead} />
      </main>
      <Footer />
      <BackToTop />
      <WhatsAppFloat />
    </div>
  );
}

import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ArticlesSection } from './components/ArticlesSection';
import { BackToTop } from './components/BackToTop';
import {
  ClientCloudSection,
  PortfolioAndQuoteSection,
} from './components/ClientsAndTestimonials';
import { ContactSection, type PresetLead } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { RoiCalculatorSection } from './components/RoiCalculatorSection';
import { SolutionsSection } from './components/SolutionsSection';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import type { AboutSubSection } from './data/companyData';

export default function App() {
  const [presetLead, setPresetLead] = useState<PresetLead | null>(null);
  const [activeAboutTab, setActiveAboutTab] = useState<AboutSubSection>(() => {
    if (typeof window !== 'undefined' && window.location.hash === '#team-kami') {
      return 'team-kami';
    }
    return 'visi-misi';
  });

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === '#team-kami') {
        setActiveAboutTab('team-kami');
      } else if (window.location.hash === '#visi-misi') {
        setActiveAboutTab('visi-misi');
      }
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleSelectAboutTab = (tab: AboutSubSection, scrollToSection = false) => {
    setActiveAboutTab(tab);
    if (scrollToSection) {
      const target = document.getElementById('tentang');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleNavigateContact = (
    message?: string,
    targetId: 'form-penawaran' | 'kontak' | 'estimasi-roi' = 'form-penawaran',
  ) => {
    if (message) {
      setPresetLead({ message, source: 'contact_form', nonce: Date.now() });
    }
    const target = document.getElementById(targetId);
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
    <div className="min-h-screen bg-band text-default transition-colors duration-200">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-primary-solid focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Lewati ke konten utama
      </a>
      <Header
        activeAboutTab={activeAboutTab}
        onSelectAboutTab={(tab) => handleSelectAboutTab(tab, true)}
        onScheduleDemo={(msg) => handleNavigateContact(msg, 'form-penawaran')}
      />
      <main id="konten-utama" tabIndex={-1} className="focus:outline-none">
        <HeroSection
          onConsult={() =>
            handleNavigateContact(
              'Saya ingin konsultasi & jadwal demo terkait sistem parkir digital.',
              'form-penawaran',
            )
          }
        />
        <AboutSection
          activeTab={activeAboutTab}
          onTabChange={(tab) => handleSelectAboutTab(tab, false)}
          onWatchShowcase={() => handleNavigateContact(undefined, 'estimasi-roi')}
        />
        <SolutionsSection
          onRequestSolutionDemo={(solutionTitle) =>
            handleNavigateContact(
              `Mohon jadwalkan demo untuk solusi: ${solutionTitle}.`,
              'form-penawaran',
            )
          }
        />
        <RoiCalculatorSection onApplyToDemo={handleApplyRoiToDemo} />
        <PortfolioAndQuoteSection />
        <ArticlesSection />
        <ClientCloudSection />
        <FaqSection />
        <ContactSection presetLead={presetLead} />
      </main>
      <Footer onSelectAboutTab={(tab) => handleSelectAboutTab(tab, true)} />
      <BackToTop />
      <WhatsAppFloat />
    </div>
  );
}

import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ArticlesSection } from './components/ArticlesSection';
import { BackToTop } from './components/BackToTop';
import { PortfolioAndQuoteSection } from './components/ClientsAndTestimonials';
import { ContactSection, type PresetLead } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import {
  PartnershipSchemesSection,
  PropertySegmentsSection,
  TechnologyFeaturesSection,
  TrustLogoStrip,
} from './components/ReferenceFunnelSections';
import { RoiCalculatorSection } from './components/RoiCalculatorSection';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import type { AboutSubSection } from './data/companyData';

export default function App() {
  const [presetLead, setPresetLead] = useState<PresetLead | null>(null);
  const [selectedHeroProperty, setSelectedHeroProperty] = useState<string>('');
  const [activeAboutTab, setActiveAboutTab] = useState<AboutSubSection>(() => {
    if (typeof window === 'undefined') return 'profil-perusahaan';
    const hash = window.location.hash;
    if (hash === '#visi-misi') return 'visi-misi';
    if (hash === '#direksi' || hash === '#team-kami') return 'direksi';
    if (hash === '#faq') return 'faq';
    return 'profil-perusahaan';
  });

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash === '#profil-perusahaan') {
        setActiveAboutTab('profil-perusahaan');
      } else if (hash === '#visi-misi') {
        setActiveAboutTab('visi-misi');
      } else if (hash === '#direksi' || hash === '#team-kami') {
        setActiveAboutTab('direksi');
      } else if (hash === '#faq') {
        setActiveAboutTab('faq');
      }
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleSelectAboutTab = (tab: AboutSubSection, scrollToSection = false) => {
    setActiveAboutTab(tab);
    if (scrollToSection) {
      window.requestAnimationFrame(() => {
        const targetId =
          tab === 'direksi' ? 'direksi' : tab === 'faq' ? 'faq' : 'tentang';
        const target =
          document.getElementById(targetId) ?? document.getElementById('tentang');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
  };

  const handleSelectPropertySegment = (propertyType: string) => {
    setSelectedHeroProperty(propertyType);
    const target = document.getElementById('form-hero');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleNavigateContact = (
    message?: string,
    targetId: 'form-penawaran' | 'form-hero' | 'estimasi-roi' = 'form-penawaran',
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
    <div className="min-h-screen bg-page text-default transition-colors duration-200">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-primary-solid focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Lewati ke konten utama
      </a>
      <Header
        activeAboutTab={activeAboutTab}
        onSelectAboutTab={(tab) => handleSelectAboutTab(tab, true)}
        onScheduleDemo={() => handleNavigateContact(undefined, 'form-hero')}
      />
      <main id="konten-utama" tabIndex={-1} className="focus:outline-none">
        {/* 1. Beranda (Hero & Lead Form + Trust Strip) */}
        <HeroSection selectedProperty={selectedHeroProperty} />
        <TrustLogoStrip />

        {/* 2. Tentang Kami (Visi & Misi + 4 Swipeable Team Cards) */}
        <AboutSection
          activeTab={activeAboutTab}
          onTabChange={(tab) => handleSelectAboutTab(tab, false)}
          onWatchShowcase={() => handleNavigateContact(undefined, 'estimasi-roi')}
        />

        {/* 3. Layanan (Target Properti, Teknologi, Skema Kerja Sama & Kalkulator ROI) */}
        <PropertySegmentsSection onSelectProperty={handleSelectPropertySegment} />
        <TechnologyFeaturesSection />
        <PartnershipSchemesSection
          onSelectScheme={(schemeName) =>
            handleNavigateContact(
              `Tertarik dengan skema ${schemeName}. Mohon jadwal survei lokasi & proposal.`,
              'form-penawaran',
            )
          }
        />
        <RoiCalculatorSection onApplyToDemo={handleApplyRoiToDemo} />

        {/* 4. Portofolio & Testimoni */}
        <PortfolioAndQuoteSection
          onRequestCaseStudy={(projectTitle) =>
            handleNavigateContact(
              `Mohon kirimkan proposal & studi kasus serupa dengan ${projectTitle}.`,
              'form-penawaran',
            )
          }
        />

        {/* 5. Artikel */}
        <ArticlesSection />

        {/* 6. Kontak */}
        <ContactSection presetLead={presetLead} />
      </main>
      <Footer onSelectAboutTab={(tab) => handleSelectAboutTab(tab, true)} />
      <BackToTop />
      <WhatsAppFloat />
    </div>
  );
}

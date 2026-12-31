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
  EquipmentRentalModelsSection,
  ParkingManagementModelsSection,
  PartnershipSchemesSection,
  PropertySegmentsSection,
  SystemRentalSection,
  TechnologyFeaturesSection,
  TrustLogoStrip,
} from './components/ReferenceFunnelSections';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import type { AboutSubSection } from './data/companyData';
import {
  smoothScrollToElement,
  useScrollReveal,
  useSmoothScroll,
} from './utils/smoothScroll';

export default function App() {
  useSmoothScroll();
  useScrollReveal();
  const [presetLead, setPresetLead] = useState<PresetLead | null>(null);
  const [activeAboutTab, setActiveAboutTab] = useState<AboutSubSection>(() => {
    if (typeof window === 'undefined') return 'profil-perusahaan';
    const hash = window.location.hash;
    if (hash === '#visi-misi') return 'visi-misi';
    if (hash === '#core-values') return 'core-values';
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
      } else if (hash === '#core-values') {
        setActiveAboutTab('core-values');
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
        const target =
          document.getElementById(tab) ?? document.getElementById('tentang');
        smoothScrollToElement(target);
      });
    }
  };

  const handleSelectPropertySegment = (propertyType: string) => {
    setPresetLead({
      slotInfo: propertyType,
      message: `Tertarik solusi parkir untuk ${propertyType}. Mohon jadwal survei lokasi & estimasi pendapatan.`,
      source: 'contact_form',
      nonce: Date.now(),
    });
    smoothScrollToElement(document.getElementById('form-penawaran'));
  };

  const handleNavigateContact = (
    message?: string,
    targetId: 'form-penawaran' | 'form-hero' = 'form-penawaran',
  ) => {
    if (message) {
      setPresetLead({ message, source: 'contact_form', nonce: Date.now() });
    }
    smoothScrollToElement(document.getElementById(targetId));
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
        onScheduleDemo={() => handleNavigateContact(undefined, 'form-penawaran')}
      />
      <main id="konten-utama" tabIndex={-1} className="focus:outline-none">
        {/* 1. Beranda (Hero & Trust Strip) */}
        <HeroSection
          onScheduleDemo={() => handleNavigateContact(undefined, 'form-penawaran')}
        />
        <TrustLogoStrip />

        {/* 2. Tentang Kami (Visi & Misi + 4 Swipeable Team Cards) */}
        <AboutSection />

        {/* 3. Layanan (Target Properti, Teknologi & Skema Kerja Sama) */}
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
        <ParkingManagementModelsSection
          onSelectModel={(modelName) =>
            handleNavigateContact(
              `Tertarik dengan skema Pengelolaan Parkir (${modelName}). Mohon jadwal survei lokasi & proposal.`,
              'form-penawaran',
            )
          }
        />
        <EquipmentRentalModelsSection
          onSelectOption={(optionName) =>
            handleNavigateContact(
              `Tertarik dengan skema Jual Dan Sewa Alat (${optionName}). Mohon jadwal survei lokasi & penawaran.`,
              'form-penawaran',
            )
          }
        />
        <SystemRentalSection
          onSelectModule={(moduleName) =>
            handleNavigateContact(
              `Tertarik dengan skema Sewa Sistem (${moduleName}). Mohon jadwal demo & penawaran.`,
              'form-penawaran',
            )
          }
        />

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

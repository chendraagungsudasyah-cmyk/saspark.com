import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { CONTACT_INFO, type AboutSubSection } from '../data/companyData';
import { ThemeToggle } from './ThemeToggle';
import { smoothScrollToElement } from '../utils/smoothScroll';

interface HeaderProps {
  activeAboutTab: AboutSubSection;
  onSelectAboutTab: (tab: AboutSubSection) => void;
  onScheduleDemo: (presetMessage?: string) => void;
}

type DropdownKey = 'about' | 'business';

interface NavItem {
  href: string;
  label: string;
  dropdownKey?: DropdownKey;
}

const NAV_LINKS: NavItem[] = [
  { href: '#beranda', label: 'Beranda' },
  { href: '#tentang', label: 'Tentang Kami', dropdownKey: 'about' },
  { href: '#solusi', label: 'Layanan' },
  { href: '#skema-kerja-sama', label: 'Skema Bisnis', dropdownKey: 'business' },
  { href: '#portofolio', label: 'Portofolio' },
  { href: '#artikel', label: 'Artikel' },
  { href: '#kontak', label: 'Kontak' },
];

const ABOUT_SUBMENU: { id: AboutSubSection; href: string; label: string }[] = [
  { id: 'profil-perusahaan', href: '#profil-perusahaan', label: 'Profil Perusahaan' },
  { id: 'visi-misi', href: '#visi-misi', label: 'Visi & Misi' },
  { id: 'core-values', href: '#core-values', label: 'Core Values' },
  { id: 'direksi', href: '#direksi', label: 'Direksi' },
  { id: 'faq', href: '#faq', label: 'FAQ' },
];

const BUSINESS_SUBMENU: { id: string; href: string; label: string }[] = [
  {
    id: 'pengelolaan-area-parkir',
    href: '#pengelolaan-area-parkir',
    label: 'Pengelolaan Area Parkir',
  },
  {
    id: 'jual-sewa-perangkat-parkir',
    href: '#jual-sewa-perangkat-parkir',
    label: 'Jual Dan Sewa Perangkat Parkir',
  },
  {
    id: 'sewa-sistem',
    href: '#sewa-sistem',
    label: 'Sewa Sistem',
  },
];

export function Header({
  activeAboutTab,
  onSelectAboutTab,
  onScheduleDemo,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredDropdown, setHoveredDropdown] = useState<DropdownKey | null>(null);
  const [pinnedDropdown, setPinnedDropdown] = useState<DropdownKey | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('');
  const [activeBusinessId, setActiveBusinessId] = useState<string>('');
  const navRef = useRef<HTMLElement | null>(null);

  const openDropdown = hoveredDropdown ?? pinnedDropdown;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);

      const scrollOffset = window.scrollY + 160;
      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.querySelector(link.href) as HTMLElement | null;
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (top <= scrollOffset) {
            current = link.href;
          }
        }
      }
      setActiveHref(current);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        setHoveredDropdown(null);
        setPinnedDropdown(null);
      }
    };
    const handleOutsideClick = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setHoveredDropdown(null);
        setPinnedDropdown(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  const handleDropdownTriggerClick = (key: DropdownKey) => {
    if (pinnedDropdown === key) {
      setPinnedDropdown(null);
      setHoveredDropdown(null);
    } else {
      setPinnedDropdown(key);
    }
  };

  const handleAboutSubMenuSelect = (tab: AboutSubSection) => {
    setHoveredDropdown(null);
    setPinnedDropdown(null);
    setMobileOpen(false);
    window.history.replaceState(null, '', `#${tab}`);
    onSelectAboutTab(tab);
  };

  const handleBusinessSubMenuSelect = (id: string) => {
    setActiveBusinessId(id);
    setHoveredDropdown(null);
    setPinnedDropdown(null);
    setMobileOpen(false);
    window.history.replaceState(null, '', `#${id}`);
    window.requestAnimationFrame(() => {
      const target =
        document.getElementById('skema-kerja-sama') ?? document.getElementById(id);
      smoothScrollToElement(target);
    });
  };

  const overHero = !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 w-full border-b transition-all duration-200 ${
        overHero
          ? 'border-white/15 bg-[#001733]/35 backdrop-blur-md'
          : 'border-line bg-page/95 backdrop-blur-xl shadow-xs'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:h-[72px] lg:gap-3 xl:gap-6 xl:px-8">
        <a
          href="#beranda"
          className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap font-display text-[15px] font-extrabold tracking-[-0.02em] transition-colors sm:text-base xl:gap-2.5 xl:text-[17px] ${
            overHero ? 'text-white' : 'text-heading'
          }`}
        >
          <img
            src="/assets/saspark-mark.png"
            alt="Logo PT Sejahtera Aman Sejati"
            width={34}
            height={34}
            className="h-8 w-8 shrink-0 object-contain xl:h-8.5 xl:w-8.5"
          />
          <span>PT Sejahtera Aman Sejati</span>
        </a>

        <nav
          ref={navRef}
          aria-label="Navigasi utama"
          className="hidden items-center gap-2.5 lg:flex xl:gap-4"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;

            if (link.dropdownKey) {
              const key = link.dropdownKey;
              const isMenuOpen = openDropdown === key;
              const subItems = key === 'about' ? ABOUT_SUBMENU : BUSINESS_SUBMENU;
              const menuLabel =
                key === 'about' ? 'Sub menu Tentang Kami' : 'Sub menu Skema Bisnis';

              return (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setHoveredDropdown(key)}
                  onMouseLeave={() => setHoveredDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isMenuOpen}
                    aria-haspopup="menu"
                    onClick={() => handleDropdownTriggerClick(key)}
                    className={`relative inline-flex shrink-0 cursor-pointer items-center gap-0.5 whitespace-nowrap py-2 text-xs font-medium transition-colors duration-150 xl:gap-1 xl:text-sm ${
                      overHero
                        ? isActive
                          ? 'font-semibold text-[#8DC9FF]'
                          : 'text-white/90 hover:text-[#8DC9FF]'
                        : isActive
                          ? 'font-semibold text-primary'
                          : 'text-default hover:text-primary'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        isMenuOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 bottom-0.5 h-0.5 rounded-full ${
                          overHero ? 'bg-[#8DC9FF]' : 'bg-primary'
                        }`}
                      />
                    )}
                  </button>

                  {isMenuOpen && (
                    <div
                      role="menu"
                      aria-label={menuLabel}
                      className="absolute left-0 top-full z-50 pt-1.5"
                    >
                      <div className="min-w-[240px] rounded-xl border border-line bg-card p-1.5 shadow-lg shadow-slate-900/10 dark:shadow-black/50">
                        {subItems.map((item) => {
                          const isSubActive =
                            key === 'about'
                              ? activeAboutTab === item.id
                              : activeBusinessId === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              role="menuitem"
                              onClick={() =>
                                key === 'about'
                                  ? handleAboutSubMenuSelect(item.id as AboutSubSection)
                                  : handleBusinessSubMenuSelect(item.id)
                              }
                              className={`flex min-h-[40px] w-full cursor-pointer items-center whitespace-nowrap rounded-lg px-3.5 py-2 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary ${
                                isSubActive
                                  ? 'bg-primary/10 font-semibold text-primary'
                                  : 'font-medium text-default hover:bg-band hover:text-primary'
                              }`}
                            >
                              {item.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-2 text-xs font-medium transition-colors duration-150 xl:text-sm ${
                  overHero
                    ? isActive
                      ? 'font-semibold text-[#8DC9FF]'
                      : 'text-white/90 hover:text-[#8DC9FF]'
                    : isActive
                      ? 'font-semibold text-primary'
                      : 'text-default hover:text-primary'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0.5 h-0.5 rounded-full ${
                      overHero ? 'bg-[#8DC9FF]' : 'bg-primary'
                    }`}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <a
            href={`tel:${CONTACT_INFO.whatsapp.replace(/\s+/g, '')}`}
            className={`hidden shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-xs font-semibold transition-colors 2xl:inline-flex ${
              overHero
                ? 'text-white hover:text-[#8DC9FF]'
                : 'text-heading hover:text-primary'
            }`}
          >
            <Phone
              className={`h-3.5 w-3.5 ${overHero ? 'text-[#8DC9FF]' : 'text-primary'}`}
              aria-hidden="true"
            />
            <span className="tabular-nums">{CONTACT_INFO.whatsapp}</span>
          </a>

          <ThemeToggle onDarkHero={overHero} />

          <button
            type="button"
            onClick={() =>
              onScheduleDemo(
                'Saya ingin menjadwalkan konsultasi & estimasi pendapatan parkir gratis.',
              )
            }
            className="hidden min-h-[40px] shrink-0 whitespace-nowrap rounded-lg bg-[#F58220] px-3 py-2 text-xs font-bold text-[#001C3E] transition-colors duration-150 hover:bg-[#E07010] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F58220] sm:inline-flex sm:items-center xl:px-4 xl:text-sm"
          >
            Konsultasi Gratis
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors lg:hidden ${
              overHero
                ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                : 'border-line bg-card text-heading hover:bg-band'
            }`}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigasi seluler"
          className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-line bg-page px-5 pb-5 pt-3 lg:hidden"
        >
          <div className="flex flex-col divide-y divide-line/60">
            {NAV_LINKS.map((link) => {
              if (link.dropdownKey) {
                const key = link.dropdownKey;
                const subItems = key === 'about' ? ABOUT_SUBMENU : BUSINESS_SUBMENU;
                return (
                  <div key={link.href} className="py-1">
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[44px] items-center text-sm font-semibold text-heading transition-colors hover:text-primary"
                    >
                      {link.label}
                    </a>
                    <div className="mb-1 flex flex-col gap-0.5 pl-4">
                      {subItems.map((item) => {
                        const isSubActive =
                          key === 'about'
                            ? activeAboutTab === item.id
                            : activeBusinessId === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() =>
                              key === 'about'
                                ? handleAboutSubMenuSelect(item.id as AboutSubSection)
                                : handleBusinessSubMenuSelect(item.id)
                            }
                            className={`flex min-h-[44px] w-full items-center rounded-lg px-3 text-left text-sm transition-colors ${
                              isSubActive
                                ? 'bg-primary/10 font-semibold text-primary'
                                : 'font-medium text-muted hover:text-primary'
                            }`}
                          >
                            {item.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              }

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center text-sm font-medium text-default transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onScheduleDemo(
                'Saya ingin menjadwalkan konsultasi & estimasi pendapatan parkir gratis.',
              );
            }}
            className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#F58220] px-5 py-2.5 text-sm font-bold text-[#001C3E] transition-colors hover:bg-[#E07010]"
          >
            Konsultasi Gratis
          </button>
        </nav>
      )}
    </header>
  );
}

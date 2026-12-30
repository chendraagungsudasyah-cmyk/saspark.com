import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import type { AboutSubSection } from '../data/companyData';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  activeAboutTab: AboutSubSection;
  onSelectAboutTab: (tab: AboutSubSection) => void;
  onScheduleDemo: (presetMessage?: string) => void;
}

const NAV_LINKS = [
  { href: '#beranda', label: 'Beranda' },
  { href: '#tentang', label: 'Tentang Kami', hasSubMenu: true },
  { href: '#layanan', label: 'Layanan' },
  { href: '#portofolio', label: 'Portofolio' },
  { href: '#artikel', label: 'Artikel' },
  { href: '#kontak', label: 'Kontak' },
];

const ABOUT_SUBMENU: { id: AboutSubSection; href: string; label: string }[] = [
  { id: 'visi-misi', href: '#visi-misi', label: 'Visi & Misi' },
  { id: 'team-kami', href: '#team-kami', label: 'Team Kami' },
];

export function Header({
  activeAboutTab,
  onSelectAboutTab,
  onScheduleDemo,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoverOpen, setHoverOpen] = useState(false);
  const [pinnedOpen, setPinnedOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#beranda');
  const aboutDropdownRef = useRef<HTMLDivElement | null>(null);

  const aboutMenuOpen = hoverOpen || pinnedOpen;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);

      const scrollOffset = window.scrollY + 160;
      let current = '#beranda';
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
        setHoverOpen(false);
        setPinnedOpen(false);
      }
    };
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        aboutDropdownRef.current &&
        !aboutDropdownRef.current.contains(event.target as Node)
      ) {
        setHoverOpen(false);
        setPinnedOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  const handleAboutTriggerClick = () => {
    if (pinnedOpen) {
      setPinnedOpen(false);
      setHoverOpen(false);
    } else {
      setPinnedOpen(true);
    }
  };

  const handleSubMenuSelect = (tab: AboutSubSection) => {
    setHoverOpen(false);
    setPinnedOpen(false);
    setMobileOpen(false);
    onSelectAboutTab(tab);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
        scrolled
          ? 'border-line bg-page/85 backdrop-blur-lg'
          : 'border-line/50 bg-page/95 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:h-[70px] lg:gap-6">
        <a
          href="#beranda"
          className="inline-flex min-h-[40px] shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-base font-extrabold tracking-[-0.02em] text-heading sm:text-[17px]"
        >
          <img
            src="/assets/saspark-mark.png"
            alt="Logo PT Sejahtera Aman Sejati"
            width={36}
            height={36}
            className="h-9 w-9 shrink-0 object-contain"
          />
          <span>PT Sejahtera Aman Sejati</span>
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;

            if (link.hasSubMenu) {
              return (
                <div
                  key={link.href}
                  ref={aboutDropdownRef}
                  className="relative"
                  onMouseEnter={() => setHoverOpen(true)}
                  onMouseLeave={() => setHoverOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={aboutMenuOpen}
                    aria-haspopup="menu"
                    onClick={handleAboutTriggerClick}
                    className={`relative inline-flex shrink-0 items-center gap-1 whitespace-nowrap py-2 text-sm font-medium transition-colors duration-150 ${
                      isActive
                        ? 'font-semibold text-primary'
                        : 'text-default hover:text-primary'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        aboutMenuOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0.5 h-0.5 rounded-full bg-primary"
                      />
                    )}
                  </button>

                  {aboutMenuOpen && (
                    <div
                      role="menu"
                      aria-label="Sub menu Tentang Kami"
                      className="absolute left-0 top-full z-50 pt-1.5"
                    >
                      <div className="min-w-[180px] rounded-xl border border-line bg-card p-1.5 shadow-lg shadow-slate-900/10 dark:shadow-black/50">
                        {ABOUT_SUBMENU.map((item) => {
                          const isSubActive = activeAboutTab === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              role="menuitem"
                              onClick={() => handleSubMenuSelect(item.id)}
                              className={`flex min-h-[40px] w-full items-center whitespace-nowrap rounded-lg px-3.5 py-2 text-left text-sm transition-colors ${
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
                className={`relative shrink-0 whitespace-nowrap py-2 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'font-semibold text-primary'
                    : 'text-default hover:text-primary'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0.5 h-0.5 rounded-full bg-primary"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => onScheduleDemo()}
            className="hidden min-h-[40px] shrink-0 whitespace-nowrap rounded-lg bg-primary-solid px-4.5 py-2 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-primary-solid-hover focus-visible:outline-2 focus-visible:outline-offset-2 sm:inline-flex sm:items-center"
          >
            Jadwalkan Demo
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-card text-heading transition-colors hover:bg-band lg:hidden"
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
          className="border-t border-line bg-page px-5 pb-5 pt-3 lg:hidden"
        >
          <div className="flex flex-col divide-y divide-line/60">
            {NAV_LINKS.map((link) => {
              if (link.hasSubMenu) {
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
                      {ABOUT_SUBMENU.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSubMenuSelect(item.id)}
                          className={`flex min-h-[44px] w-full items-center rounded-lg px-3 text-left text-sm transition-colors ${
                            activeAboutTab === item.id
                              ? 'bg-primary/10 font-semibold text-primary'
                              : 'font-medium text-muted hover:text-primary'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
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
              onScheduleDemo();
            }}
            className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-primary-solid px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-solid-hover"
          >
            Jadwalkan Demo
          </button>
        </nav>
      )}
    </header>
  );
}

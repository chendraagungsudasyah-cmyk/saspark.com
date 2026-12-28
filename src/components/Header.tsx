import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  onScheduleDemo: (presetMessage?: string) => void;
}

const NAV_LINKS = [
  { href: '#beranda', label: 'Beranda' },
  { href: '#tentang', label: 'Tentang Kami' },
  { href: '#layanan', label: 'Layanan' },
  { href: '#alat-dan-sistem', label: 'Alat dan Sistem' },
  { href: '#skema-bisnis', label: 'Skema Bisnis' },
];

export function Header({ onScheduleDemo }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#beranda');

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
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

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
          className="inline-flex min-h-[40px] shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-base font-extrabold tracking-tight text-heading sm:text-[17px]"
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
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center text-sm font-medium text-default transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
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

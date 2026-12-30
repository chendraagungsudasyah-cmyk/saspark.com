import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

const THEME_STORAGE_KEY = 'sas_theme';

function getInitialIsDark(): boolean {
  if (typeof window === 'undefined') return false;
  return document.documentElement.classList.contains('dark');
}

interface ThemeToggleProps {
  onDarkHero?: boolean;
}

export function ThemeToggle({ onDarkHero = false }: ThemeToggleProps) {
  const [isDark, setIsDark] = useState<boolean>(getInitialIsDark);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage access errors
    }
  }, [isDark]);

  return (
    <button
      type="button"
      onClick={() => setIsDark((prev) => !prev)}
      aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
      title={isDark ? 'Mode terang' : 'Mode gelap'}
      data-testid="theme-toggle"
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
        onDarkHero
          ? 'border-white/25 bg-white/10 text-white hover:bg-white/20 focus-visible:outline-white'
          : 'border-line bg-card text-heading hover:bg-band'
      }`}
    >
      {isDark ? (
        <Sun className="h-[18px] w-[18px] text-amber-300" aria-hidden="true" />
      ) : (
        <Moon
          className={`h-[18px] w-[18px] ${onDarkHero ? 'text-white' : 'text-slate-700'}`}
          aria-hidden="true"
        />
      )}
    </button>
  );
}

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

const THEME_STORAGE_KEY = 'sas_theme';

function getInitialIsDark(): boolean {
  if (typeof window === 'undefined') return false;
  return document.documentElement.classList.contains('dark');
}

export function ThemeToggle() {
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
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-card text-heading transition-colors duration-150 hover:bg-band focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      {isDark ? (
        <Sun className="h-[18px] w-[18px] text-amber-400" aria-hidden="true" />
      ) : (
        <Moon className="h-[18px] w-[18px] text-slate-700" aria-hidden="true" />
      )}
    </button>
  );
}

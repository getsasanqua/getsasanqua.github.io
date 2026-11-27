import { Moon, Sun } from 'lucide-react';

interface ThemePillProps {
  theme: 'dark' | 'light';
  onToggle: () => void;
}

export function ThemePill({ theme, onToggle }: ThemePillProps) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to Daylight theme' : 'Switch to Matte Obsidian theme'}
      className="relative inline-flex h-8 w-[58px] shrink-0 cursor-pointer items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 transition-colors hover:border-[var(--border-strong)]"
    >
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full bg-[var(--text-primary)] text-[var(--bg-canvas)] transition-transform duration-180 ease-[var(--ease-out-expo)] ${
          isDark ? 'translate-x-[24px]' : 'translate-x-0'
        }`}
      >
        {isDark ? (
          <Moon className="h-3.5 w-3.5" strokeWidth={1.9} />
        ) : (
          <Sun className="h-3.5 w-3.5" strokeWidth={1.9} />
        )}
      </span>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-[var(--text-muted)] ${
          isDark ? 'left-2' : 'right-2'
        }`}
      >
        {isDark ? (
          <Sun className="h-3.5 w-3.5" strokeWidth={1.75} />
        ) : (
          <Moon className="h-3.5 w-3.5" strokeWidth={1.75} />
        )}
      </span>
    </button>
  );
}

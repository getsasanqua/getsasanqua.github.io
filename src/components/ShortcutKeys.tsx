import { ArrowBigUp, Command, CornerDownLeft } from 'lucide-react';

export type ShortcutToken = 'cmd' | 'shift' | 'enter' | (string & {});

type ShortcutSize = 'xs' | 'sm' | 'md';
type KbdTone = 'subtle' | 'strong' | 'accent';

interface ShortcutGlyphsProps {
  keys: readonly ShortcutToken[];
  size: ShortcutSize;
}

const SIZE_STYLES: Record<
  ShortcutSize,
  {
    gap: string;
    text: string;
    cmdIcon: string;
    shiftIcon: string;
    enterIcon: string;
    stroke: number;
    kbdPad: string;
    kbdRadius: string;
  }
> = {
  xs: {
    gap: 'gap-[3px]',
    text: 'text-[11px] leading-none',
    cmdIcon: 'h-[11.5px] w-[11.5px]',
    shiftIcon: 'h-[11.5px] w-[11.5px]',
    enterIcon: 'h-[11.5px] w-[11.5px]',
    stroke: 2,
    kbdPad: 'px-1.5 py-0.5',
    kbdRadius: 'rounded',
  },
  sm: {
    gap: 'gap-1',
    text: 'text-[11px] leading-none',
    cmdIcon: 'h-3 w-3',
    shiftIcon: 'h-3 w-3',
    enterIcon: 'h-3 w-3',
    stroke: 2,
    kbdPad: 'px-1.5 py-1',
    kbdRadius: 'rounded',
  },
  md: {
    gap: 'gap-1',
    text: 'text-xs leading-none',
    cmdIcon: 'h-[13px] w-[13px]',
    shiftIcon: 'h-[13px] w-[13px]',
    enterIcon: 'h-[13px] w-[13px]',
    stroke: 2,
    kbdPad: 'px-2.5 py-1.5',
    kbdRadius: 'rounded-md',
  },
};

const TONE_STYLES: Record<KbdTone, string> = {
  subtle:
    'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]',
  strong:
    'border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]',
  accent:
    'border border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary-text)]',
};

function getAriaLabel(keys: readonly ShortcutToken[]): string {
  return keys
    .map((key) => {
      if (key === 'cmd') return 'Command';
      if (key === 'shift') return 'Shift';
      if (key === 'enter') return 'Enter';
      return key;
    })
    .join(' ');
}

function ShortcutGlyphs({ keys, size }: ShortcutGlyphsProps) {
  const s = SIZE_STYLES[size];

  return (
    <>
      {keys.map((key, idx) => {
        if (key === 'cmd') {
          return (
            <Command
              key={`cmd-${idx}`}
              className={`${s.cmdIcon} shrink-0`}
              strokeWidth={s.stroke}
              aria-hidden="true"
            />
          );
        }
        if (key === 'shift') {
          return (
            <ArrowBigUp
              key={`shift-${idx}`}
              className={`${s.shiftIcon} shrink-0`}
              strokeWidth={s.stroke}
              aria-hidden="true"
            />
          );
        }
        if (key === 'enter') {
          return (
            <CornerDownLeft
              key={`enter-${idx}`}
              className={`${s.enterIcon} shrink-0`}
              strokeWidth={s.stroke}
              aria-hidden="true"
            />
          );
        }
        return (
          <span key={`${key}-${idx}`} className="leading-none">
            {key}
          </span>
        );
      })}
    </>
  );
}

interface KbdShortcutProps {
  keys: readonly ShortcutToken[];
  size?: ShortcutSize;
  tone?: KbdTone;
  className?: string;
}

export function KbdShortcut({
  keys,
  size = 'sm',
  tone = 'subtle',
  className = '',
}: KbdShortcutProps) {
  const s = SIZE_STYLES[size];

  return (
    <kbd
      aria-label={getAriaLabel(keys)}
      className={`font-mono-tabular inline-flex shrink-0 items-center font-medium ${s.gap} ${s.text} ${s.kbdPad} ${s.kbdRadius} ${TONE_STYLES[tone]} ${className}`.trim()}
    >
      <ShortcutGlyphs keys={keys} size={size} />
    </kbd>
  );
}

interface ShortcutInlineProps {
  keys: readonly ShortcutToken[];
  size?: ShortcutSize;
  className?: string;
}

export function ShortcutInline({
  keys,
  size = 'sm',
  className = '',
}: ShortcutInlineProps) {
  const s = SIZE_STYLES[size];

  return (
    <kbd
      aria-label={getAriaLabel(keys)}
      className={`font-mono-tabular inline-flex shrink-0 items-center font-medium ${s.gap} ${s.text} ${className}`.trim()}
    >
      <ShortcutGlyphs keys={keys} size={size} />
    </kbd>
  );
}

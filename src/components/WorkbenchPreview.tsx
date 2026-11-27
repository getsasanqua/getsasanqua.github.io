import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Command,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import sasanquaLogo from '../assets/sasanqua-logo.png';
import { CLIPBOARD_SAMPLES, COPY, type Lang, TOOLS } from '../data/content';
import { ToolIcon } from './ToolIcon';

interface WorkbenchPreviewProps {
  lang: Lang;
}

export function WorkbenchPreview({ lang }: WorkbenchPreviewProps) {
  const t = COPY[lang].preview;
  const [mode, setMode] = useState<'spotlight' | 'catalog'>('spotlight');
  const [sampleIndex, setSampleIndex] = useState(0);
  const [query, setQuery] = useState('');
  const [pipedTarget, setPipedTarget] = useState<string | null>(null);

  const activeSample = CLIPBOARD_SAMPLES[sampleIndex];

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TOOLS;
    return TOOLS.filter(
      (tool) =>
        tool.name.toLowerCase().includes(q) ||
        tool.description[lang].toLowerCase().includes(q) ||
        tool.categoryLabel[lang].toLowerCase().includes(q)
    );
  }, [lang, query]);

  const quickLaunchTools = useMemo(() => {
    const matched = TOOLS.find((tool) => tool.id === activeSample.matchedToolId);
    const others = TOOLS.filter((tool) => tool.id !== activeSample.matchedToolId).slice(0, 3);
    return matched ? [matched, ...others] : TOOLS.slice(0, 4);
  }, [activeSample.matchedToolId]);

  const handleSelectSample = (idx: number) => {
    setSampleIndex(idx);
    setPipedTarget(null);
  };

  const handleSimulateSmartOpen = () => {
    const nextIdx = (sampleIndex + 1) % CLIPBOARD_SAMPLES.length;
    setSampleIndex(nextIdx);
    setPipedTarget(null);
    setMode('spotlight');
  };

  const handleSelectCatalogTool = (toolId: string) => {
    const matchIdx = CLIPBOARD_SAMPLES.findIndex((s) => s.matchedToolId === toolId);
    if (matchIdx >= 0) {
      setSampleIndex(matchIdx);
      setPipedTarget(null);
      setMode('spotlight');
    }
  };

  return (
    <div className="mx-auto mt-10 w-full max-w-[1000px]">
      {/* Clipboard Sample Trigger Strip */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)]">
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent-primary)]" strokeWidth={1.75} />
            {t.tryLabel}
          </span>
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Clipboard samples">
            {CLIPBOARD_SAMPLES.map((sample, idx) => {
              const active = idx === sampleIndex;
              return (
                <button
                  key={sample.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectSample(idx)}
                  className={`font-mono-tabular cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    active
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--text-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {sample.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSimulateSmartOpen}
            className="font-mono-tabular inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]"
          >
            <Command className="h-3 w-3 text-[var(--accent-primary)]" strokeWidth={1.75} />
            {t.simulateBtn}
          </button>

          <div
            className="inline-flex rounded-md border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-0.5"
            role="group"
            aria-label="Shell tier mode"
          >
            <button
              type="button"
              onClick={() => setMode('spotlight')}
              className={`cursor-pointer rounded-[5px] px-2.5 py-1 text-[11px] font-medium transition-colors ${
                mode === 'spotlight'
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.modeSpotlight}
            </button>
            <button
              type="button"
              onClick={() => setMode('catalog')}
              className={`cursor-pointer rounded-[5px] px-2.5 py-1 text-[11px] font-medium transition-colors ${
                mode === 'catalog'
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.modeCatalog}
            </button>
          </div>
        </div>
      </div>

      {/* Lifted Desktop Shell Window */}
      <div
        className={`shell-morph mx-auto overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] ${
          mode === 'spotlight' ? 'max-w-[700px]' : 'max-w-[1000px]'
        }`}
        style={{
          boxShadow: mode === 'spotlight' ? 'var(--shadow-spotlight)' : 'var(--shadow-window)',
        }}
      >
        {mode === 'spotlight' ? (
          <div>
            {/* Spotlight Search Bar */}
            <div className="flex items-center gap-3 border-b border-[var(--accent-primary)] bg-[var(--bg-canvas)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" strokeWidth={1.75} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchPlaceholder}
                className="w-full bg-transparent text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <span className="font-mono-tabular hidden shrink-0 items-center gap-1 rounded px-2 py-0.5 text-[10.5px] font-medium text-[var(--state-success)] bg-[var(--state-success-soft)] sm:inline-flex">
                <ShieldCheck className="h-3 w-3" strokeWidth={1.9} />
                RAM ONLY
              </span>
            </div>

            {/* On-Demand Smart Clipboard Detection Hit Strip */}
            <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-inset)] px-4 py-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="font-mono-tabular shrink-0 rounded bg-[var(--accent-primary-soft)] px-1.5 py-0.5 text-[10.5px] font-semibold tracking-wide text-[var(--accent-primary-text)]">
                    {t.clipboardHit}
                  </span>
                  <span className="font-mono-tabular truncate text-xs text-[var(--text-primary)]">
                    {activeSample.token}
                  </span>
                </div>
                <span className="font-mono-tabular shrink-0 text-[11px] text-[var(--accent-primary-text)]">
                  {activeSample.matchedToolName} · {activeSample.confidence}% {t.confidence}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                {activeSample.summary[lang]}
              </p>

              {/* Inline Decoded Output (Flat Interior with 1px divide-y, zero nested cards) */}
              <div className="mt-3 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
                {activeSample.rows.map((row) => (
                  <div
                    key={row.key.en}
                    className="flex flex-wrap items-center justify-between gap-2 py-2 text-xs"
                  >
                    <span className="text-[var(--text-muted)]">{row.key[lang]}</span>
                    <span
                      className={`font-mono-tabular font-medium ${
                        row.tone === 'cyan'
                          ? 'text-[var(--accent-primary-text)]'
                          : row.tone === 'emerald'
                            ? 'text-[var(--state-success)]'
                            : row.tone === 'amber'
                              ? 'text-[var(--state-warning)]'
                              : 'text-[var(--text-primary)]'
                      }`}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Send output to... (PipeMenu) */}
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
                    <Send className="h-3 w-3" strokeWidth={1.75} />
                    {t.sendTo}:
                  </span>
                  {activeSample.pipeTargets.map((target) => {
                    const isPiped = pipedTarget === target;
                    return (
                      <button
                        key={target}
                        type="button"
                        onClick={() => setPipedTarget(target)}
                        className={`font-mono-tabular inline-flex cursor-pointer items-center gap-1 rounded border px-2 py-0.5 text-[11px] transition-colors ${
                          isPiped
                            ? 'border-[var(--state-success)] bg-[var(--state-success-soft)] text-[var(--state-success)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {isPiped && <Check className="h-3 w-3" strokeWidth={2} />}
                        {target}
                      </button>
                    );
                  })}
                </div>
                {pipedTarget && (
                  <span className="font-mono-tabular text-[11px] text-[var(--state-success)]">
                    {t.pipedPrefix} {pipedTarget} (RAM)
                  </span>
                )}
              </div>
            </div>

            {/* Spotlight Quick Launch Row */}
            <div className="p-4">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                  {query.trim() ? `${filteredTools.length} / 8` : t.favorites}
                </span>
                <span className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
                  ↵ Enter
                </span>
              </div>

              {filteredTools.length === 0 ? (
                <div className="py-6 text-center text-xs text-[var(--text-muted)]">
                  {t.noMatch} <span className="font-mono-tabular text-[var(--text-primary)]">"{query}"</span>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {(query.trim() ? filteredTools.slice(0, 4) : quickLaunchTools).map((tool) => {
                    const isHit = tool.id === activeSample.matchedToolId;
                    return (
                      <button
                        key={tool.id}
                        type="button"
                        onClick={() => handleSelectCatalogTool(tool.id)}
                        className={`flex cursor-pointer flex-col items-start gap-2 rounded-xl border p-3 text-left transition-colors ${
                          isHit
                            ? 'border-[var(--accent-primary)] bg-[var(--bg-surface-hover)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]'
                        }`}
                      >
                        <div className="flex w-full items-center justify-between">
                          <span
                            className={`flex h-7 w-7 items-center justify-center rounded-md border bg-[var(--bg-inset)] ${
                              isHit
                                ? 'border-[var(--accent-primary)] text-[var(--accent-primary)]'
                                : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
                            }`}
                          >
                            <ToolIcon id={tool.id} className="h-3.5 w-3.5" />
                          </span>
                          <span className="font-mono-tabular text-[10px] text-[var(--text-muted)]">
                            {tool.shortcut}
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-[var(--text-primary)]">
                          {tool.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Spotlight Footer */}
            <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs">
              <button
                type="button"
                onClick={() => setMode('catalog')}
                className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.75} />
                {t.expandHint}
                <kbd className="font-mono-tabular ml-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-0.5 text-[10px] text-[var(--text-muted)]">
                  ⌘E
                </kbd>
              </button>
              <button
                type="button"
                onClick={() => setMode('catalog')}
                aria-label={t.expandHint}
                className="inline-flex cursor-pointer items-center gap-1 text-[11px] text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
              >
                <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        ) : (
          /* Expanded Catalog Tier */
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-3">
              <div className="flex items-center gap-2.5">
                <img
                  src={sasanquaLogo}
                  alt="Sasanqua"
                  className="h-7 w-7 rounded-md"
                />
                <span className="text-sm font-semibold text-[var(--text-primary)]">
                  Sasanqua
                </span>
                <span className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
                  / {t.allToolsTitle}
                </span>
              </div>

              <div className="flex flex-1 items-center justify-end gap-2.5 sm:max-w-[360px]">
                <div className="flex flex-1 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2.5 py-1.5 focus-within:border-[var(--accent-primary)]">
                  <Search className="h-3.5 w-3.5 text-[var(--text-muted)]" strokeWidth={1.75} />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    aria-label={t.searchPlaceholder}
                    className="w-full bg-transparent text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setMode('spotlight')}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <Minimize2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span className="hidden sm:inline">{t.collapseHint}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2 lg:grid-cols-4">
              {filteredTools.map((tool) => {
                const isHit = tool.id === activeSample.matchedToolId;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => handleSelectCatalogTool(tool.id)}
                    className={`flex cursor-pointer flex-col rounded-xl border p-3.5 text-left transition-colors ${
                      isHit
                        ? 'border-[var(--accent-primary)] bg-[var(--bg-surface-hover)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border bg-[var(--bg-inset)] ${
                          isHit
                            ? 'border-[var(--accent-primary)] text-[var(--accent-primary)]'
                            : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
                        }`}
                      >
                        <ToolIcon id={tool.id} className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[13px] font-semibold text-[var(--text-primary)]">
                          {tool.name}
                        </div>
                        <p className="mt-1 line-clamp-2 text-[12px] leading-snug text-[var(--text-secondary)]">
                          {tool.description[lang]}
                        </p>
                      </div>
                    </div>

                    <div className="font-mono-tabular mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2 text-[10px]">
                      {isHit ? (
                        <span className="font-semibold text-[var(--accent-primary-text)]">
                          {t.clipboardHit}
                        </span>
                      ) : (
                        <span className="text-[var(--text-muted)]">
                          {tool.engine === 'rust' ? 'RUST' : 'TS'}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                        {tool.tier === 'inline' ? '680px' : 'EXPANDED'}
                        <ArrowRight className="h-2.5 w-2.5" strokeWidth={1.75} />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

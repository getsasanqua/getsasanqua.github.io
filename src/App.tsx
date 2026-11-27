import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Cpu,
  Download,
  Github,
  Keyboard,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import sasanquaLogo from './assets/sasanqua-logo.png';
import { ThemePill } from './components/ThemePill';
import { ToolIcon } from './components/ToolIcon';
import { WorkbenchPreview } from './components/WorkbenchPreview';
import {
  COPY,
  GITHUB_ORG_URL,
  GITHUB_RELEASES_URL,
  type Lang,
  type ToolCategory,
  TOOLS,
} from './data/content';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [toolFilter, setToolFilter] = useState<'all' | ToolCategory>('all');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = COPY[lang];

  const visibleTools =
    toolFilter === 'all' ? TOOLS : TOOLS.filter((item) => item.category === toolFilter);

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Sticky 60px Hairline Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[60px] max-w-[1160px] items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#" className="flex items-center gap-2.5 text-[15px] font-semibold tracking-tight">
            <img src={sasanquaLogo} alt="Sasanqua logo" className="h-7 w-7 rounded-md" />
            <span>Sasanqua</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-6 text-[13px] font-medium text-[var(--text-secondary)] md:flex">
            <a href="#workflow" className="transition-colors hover:text-[var(--text-primary)]">
              {t.nav.features}
            </a>
            <a href="#tools" className="transition-colors hover:text-[var(--text-primary)]">
              {t.nav.tools}
            </a>
            <a href="#privacy" className="transition-colors hover:text-[var(--text-primary)]">
              {t.nav.privacy}
            </a>
            <a href="#roadmap" className="transition-colors hover:text-[var(--text-primary)]">
              {t.nav.roadmap}
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            {/* Bilingual EN / VI Switch */}
            <div
              className="font-mono-tabular inline-flex rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 text-[11px] font-medium"
              role="group"
              aria-label="Language switch"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`cursor-pointer rounded-[4px] px-2 py-1 transition-colors ${
                  lang === 'en'
                    ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('vi')}
                className={`cursor-pointer rounded-[4px] px-2 py-1 transition-colors ${
                  lang === 'vi'
                    ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                VI
              </button>
            </div>

            <ThemePill
              theme={theme}
              onToggle={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
            />

            <a
              href={GITHUB_RELEASES_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden h-8 items-center gap-1.5 rounded-md bg-[var(--text-primary)] px-3 text-[13px] font-semibold text-[var(--bg-canvas)] transition-opacity hover:opacity-90 sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={2} />
              {t.nav.download}
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Stage */}
        <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-desktop)] px-5 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20">
          <div className="mx-auto max-w-[1160px]">
            <div className="mx-auto max-w-[760px] text-center">
              <div className="mb-5 flex justify-center">
                <img
                  src={sasanquaLogo}
                  alt="Sasanqua app icon"
                  className="h-14 w-14 rounded-2xl border border-[var(--border-strong)]"
                  style={{ boxShadow: 'var(--shadow-window)' }}
                />
              </div>

              <h1 className="text-balance text-[36px] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[52px]">
                {t.hero.title}
              </h1>

              <p className="mx-auto mt-5 max-w-[64ch] text-[15px] leading-[1.6] text-[var(--text-secondary)] sm:text-[17px]">
                {t.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={GITHUB_RELEASES_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-md bg-[var(--text-primary)] px-5 text-[14px] font-semibold text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
                >
                  <Download className="h-4 w-4" strokeWidth={2} />
                  {t.hero.primaryCta}
                </a>

                <a
                  href={GITHUB_ORG_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 text-[14px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]"
                >
                  <Github className="h-4 w-4" strokeWidth={1.75} />
                  {t.hero.secondaryCta}
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" strokeWidth={1.75} />
                </a>
              </div>

              <div className="font-mono-tabular mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11.5px] text-[var(--text-muted)]">
                <span>{t.hero.metaVersion}</span>
                <span aria-hidden="true">·</span>
                <span>{t.hero.metaPlatforms}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 rounded bg-[var(--state-success-soft)] px-2 py-0.5 font-medium text-[var(--state-success)]">
                  <ShieldCheck className="h-3 w-3" strokeWidth={1.9} />
                  {t.hero.metaRam}
                </span>
              </div>
            </div>

            {/* Interactive Two-Tier Spotlight & Smart Clipboard Preview */}
            <WorkbenchPreview lang={lang} />
          </div>
        </section>

        {/* How It Works — On-Demand Smart Clipboard & Two-Tier Shell */}
        <section id="workflow" className="border-b border-[var(--border-subtle)] px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-[1160px]">
            <div className="max-w-[68ch]">
              <h2 className="text-[28px] font-bold leading-[1.18] tracking-[-0.02em] sm:text-[34px]">
                {t.workflow.heading}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-[var(--text-secondary)]">
                {t.workflow.lead}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] lg:grid-cols-2 lg:divide-x lg:divide-[var(--border-subtle)]">
              {/* Left Column: Smart Clipboard Detection */}
              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--accent-primary)]">
                    <Keyboard className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.01em]">
                    {t.workflow.hotkeyTitle}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                    {t.workflow.hotkeyBody}
                  </p>
                </div>

                <div className="mt-6 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <span className="text-[13px] text-[var(--text-secondary)]">
                      {t.workflow.hotkey1Desc}
                    </span>
                    <kbd className="font-mono-tabular shrink-0 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]">
                      ⌘ K
                    </kbd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <span className="text-[13px] text-[var(--text-secondary)]">
                      {t.workflow.hotkey2Desc}
                    </span>
                    <kbd className="font-mono-tabular shrink-0 rounded-md border border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] px-2.5 py-1 text-xs font-medium text-[var(--accent-primary-text)]">
                      ⌘ ⇧ V
                    </kbd>
                  </div>
                </div>
              </div>

              {/* Right Column: Two-Tier Shell */}
              <div className="flex flex-col justify-between border-t border-[var(--border-subtle)] p-6 sm:p-8 lg:border-t-0">
                <div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-primary)]">
                    <Layers className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.01em]">
                    {t.workflow.shellTitle}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                    {t.workflow.shellBody}
                  </p>
                </div>

                <div className="mt-6 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
                  <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                    <span className="font-mono-tabular text-xs font-medium text-[var(--accent-primary-text)]">
                      {t.workflow.tier1Label}
                    </span>
                    <span className="text-[13px] text-[var(--text-secondary)]">
                      {t.workflow.tier1Tools}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                    <span className="font-mono-tabular text-xs font-medium text-[var(--text-primary)]">
                      {t.workflow.tier2Label}
                    </span>
                    <span className="text-[13px] text-[var(--text-secondary)]">
                      {t.workflow.tier2Tools}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Phase 1 Built-In Tools Catalog */}
        <section id="tools" className="border-b border-[var(--border-subtle)] px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-[1160px]">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-[64ch]">
                <h2 className="text-[28px] font-bold leading-[1.18] tracking-[-0.02em] sm:text-[34px]">
                  {t.toolsSection.heading}
                </h2>
                <p className="mt-3 text-[15px] leading-[1.6] text-[var(--text-secondary)]">
                  {t.toolsSection.lead}
                </p>
              </div>

              <div
                className="inline-flex shrink-0 self-start rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-1 md:self-end"
                role="tablist"
                aria-label="Filter Phase 1 tools"
              >
                {(
                  [
                    { id: 'all', label: `${t.toolsSection.filterAll} (8)` },
                    { id: 'generators', label: `${t.toolsSection.filterGen} (4)` },
                    { id: 'text', label: `${t.toolsSection.filterText} (4)` },
                  ] as const
                ).map((tab) => {
                  const active = toolFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setToolFilter(tab.id)}
                      className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-[var(--bg-surface)] text-[var(--text-primary)]'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {visibleTools.map((tool) => (
                <article
                  key={tool.id}
                  className="flex flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-primary)]">
                      <ToolIcon id={tool.id} className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[14px] font-semibold leading-snug text-[var(--text-primary)]">
                        {tool.name}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-[1.45] text-[var(--text-secondary)]">
                        {tool.description[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="font-mono-tabular mt-auto flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 mt-4 text-[10.5px] text-[var(--text-muted)]">
                    <span
                      className={
                        tool.engine === 'rust'
                          ? 'text-[var(--accent-primary-text)]'
                          : 'text-[var(--text-muted)]'
                      }
                    >
                      {tool.engine === 'rust'
                        ? t.toolsSection.engineRust
                        : t.toolsSection.engineTs}
                    </span>
                    <span>
                      {tool.tier === 'inline'
                        ? t.toolsSection.tierInline
                        : t.toolsSection.tierExpanded}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Privacy & Native Rust Architecture */}
        <section id="privacy" className="border-b border-[var(--border-subtle)] px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-[1160px]">
            <div className="max-w-[66ch]">
              <h2 className="text-[28px] font-bold leading-[1.18] tracking-[-0.02em] sm:text-[34px]">
                {t.privacy.heading}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-[var(--text-secondary)]">
                {t.privacy.lead}
              </p>
            </div>

            <div className="mt-10 divide-y divide-[var(--border-subtle)] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
              {t.privacy.rows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-4 p-6 sm:px-8 md:grid-cols-[240px_1fr] md:items-start"
                >
                  <div className="flex flex-wrap items-center gap-2 md:flex-col md:items-start">
                    <span className="text-[13px] font-medium text-[var(--text-muted)]">
                      {row.label}
                    </span>
                    <span
                      className={`font-mono-tabular rounded px-2 py-0.5 text-[10.5px] font-semibold ${
                        row.badgeTone === 'emerald'
                          ? 'bg-[var(--state-success-soft)] text-[var(--state-success)]'
                          : row.badgeTone === 'cyan'
                            ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary-text)]'
                            : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {row.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                      {row.title}
                    </h3>
                    <p className="mt-1.5 max-w-[68ch] text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                      {row.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Honest Phase 1 vs Phase 2 Roadmap */}
        <section id="roadmap" className="border-b border-[var(--border-subtle)] px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-[1160px]">
            <div className="max-w-[66ch]">
              <h2 className="text-[28px] font-bold leading-[1.18] tracking-[-0.02em] sm:text-[34px]">
                {t.roadmap.heading}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-[var(--text-secondary)]">
                {t.roadmap.lead}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] md:grid-cols-2 md:divide-x md:divide-[var(--border-subtle)]">
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--border-subtle)]">
                  <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                    {t.roadmap.phase1Title}
                  </h3>
                  <span className="font-mono-tabular rounded bg-[var(--state-success-soft)] px-2 py-0.5 text-[10.5px] font-semibold text-[var(--state-success)]">
                    v0.1.0
                  </span>
                </div>
                <ul className="mt-4 space-y-3">
                  {t.roadmap.phase1Items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-[var(--text-secondary)]">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--state-success)]"
                        strokeWidth={2}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[var(--border-subtle)] p-6 sm:p-8 md:border-t-0">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--border-subtle)]">
                  <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                    {t.roadmap.phase2Title}
                  </h3>
                  <span className="font-mono-tabular rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-[10.5px] font-medium text-[var(--text-muted)]">
                    NEXT
                  </span>
                </div>
                <ul className="mt-4 space-y-3">
                  {t.roadmap.phase2Items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-[var(--text-secondary)]">
                      <Clock
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]"
                        strokeWidth={1.75}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Final Download CTA Band */}
        <section className="px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-[1160px]">
            <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-8 sm:p-12 lg:flex-row lg:items-center">
              <div className="max-w-[58ch]">
                <h2 className="text-[26px] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[32px]">
                  {t.cta.heading}
                </h2>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-[var(--text-secondary)]">
                  {t.cta.subtitle}
                </p>

                <div className="font-mono-tabular mt-5 flex flex-wrap items-center gap-2 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 rounded bg-[var(--state-success-soft)] px-2.5 py-1 font-medium text-[var(--state-success)]">
                    <Check className="h-3 w-3" strokeWidth={2} />
                    {t.cta.platformMac}
                  </span>
                  <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2.5 py-1 text-[var(--text-muted)]">
                    {t.cta.platformWin}
                  </span>
                  <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2.5 py-1 text-[var(--text-muted)]">
                    {t.cta.platformLinux}
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <a
                  href={GITHUB_RELEASES_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-md bg-[var(--text-primary)] px-5 text-[14px] font-semibold text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
                >
                  <Download className="h-4 w-4" strokeWidth={2} />
                  {t.cta.primaryCta}
                </a>

                <a
                  href={GITHUB_ORG_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-5 text-[14px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]"
                >
                  <Github className="h-4 w-4" strokeWidth={1.75} />
                  {t.cta.secondaryCta}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <img src={sasanquaLogo} alt="Sasanqua" className="h-6 w-6 rounded-md" />
            <span className="text-sm font-semibold">Sasanqua</span>
            <span className="hidden text-xs text-[var(--text-muted)] sm:inline">
              — {t.footer.tagline}
            </span>
          </div>

          <div className="font-mono-tabular flex flex-wrap items-center gap-4 text-[11.5px] text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <Cpu className="h-3.5 w-3.5" strokeWidth={1.75} />
              {t.footer.stack}
            </span>
            <a
              href={GITHUB_ORG_URL}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              github.com/getsasanqua
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

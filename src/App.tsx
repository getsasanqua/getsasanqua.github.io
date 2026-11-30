import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Download,
  Eraser,
  FolderSearch,
  Github,
  Layers,
  ListTree,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import sasanquaLogo from './assets/sasanqua-logo.png';
import allToolsDark from './assets/screenshots/all-tools-dark.png';
import allToolsLight from './assets/screenshots/all-tools-light.png';
import cleanerCachesDark from './assets/screenshots/cleaner-caches-dark.png';
import cleanerCachesLight from './assets/screenshots/cleaner-caches-light.png';
import cleanerInspectorDark from './assets/screenshots/cleaner-inspector-dark.png';
import cleanerInspectorLight from './assets/screenshots/cleaner-inspector-light.png';
import cleanerModulesDark from './assets/screenshots/cleaner-modules-dark.png';
import cleanerModulesLight from './assets/screenshots/cleaner-modules-light.png';
import spotlightDark from './assets/screenshots/spotlight-dark.png';
import spotlightInstantDark from './assets/screenshots/spotlight-instant-dark.png';
import spotlightInstantLight from './assets/screenshots/spotlight-instant-light.png';
import spotlightLight from './assets/screenshots/spotlight-light.png';
import { AppScreenshot } from './components/AppScreenshot';
import { ReleasesSection } from './components/ReleasesSection';
import { KbdShortcut } from './components/ShortcutKeys';
import { ThemePill } from './components/ThemePill';
import { ToolIcon } from './components/ToolIcon';
import {
  COPY,
  GITHUB_ORG_URL,
  GITHUB_RELEASES_URL,
  GITHUB_REPO_URL,
  type Lang,
  TOOL_CATEGORIES,
  TOOL_CATEGORY_MAP,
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

          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 text-[13px] font-medium text-[var(--text-secondary)] md:flex"
          >
            <a href="#workflow" className="transition-colors hover:text-[var(--text-primary)]">
              {t.nav.features}
            </a>
            <a href="#cleaner" className="transition-colors hover:text-[var(--text-primary)]">
              {t.nav.cleaner}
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
            <a href="#releases" className="transition-colors hover:text-[var(--text-primary)]">
              {t.nav.releases}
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
              href="#releases"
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
            <div className="mx-auto max-w-[780px] text-center">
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

              <p className="mx-auto mt-5 max-w-[66ch] text-[15px] leading-[1.6] text-[var(--text-secondary)] sm:text-[17px]">
                {t.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#releases"
                  className="inline-flex h-11 items-center gap-2 rounded-md bg-[var(--text-primary)] px-5 text-[14px] font-semibold text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
                >
                  <Download className="h-4 w-4" strokeWidth={2} />
                  {t.hero.primaryCta}
                </a>

                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 text-[14px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]"
                >
                  <Github className="h-4 w-4" strokeWidth={1.75} />
                  {t.hero.secondaryCta}
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" strokeWidth={1.75} />
                </a>
              </div>

              <div className="font-mono-tabular mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[11.5px] text-[var(--text-muted)]">
                <span className="text-[var(--text-secondary)]">{t.hero.metaMac}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[var(--text-secondary)]">{t.hero.metaWin}</span>
                <span aria-hidden="true">·</span>
                <span>{t.hero.metaLinux}</span>
              </div>
            </div>

            {/* Static Real Spotlight Desktop Screenshot */}
            <figure className="mx-auto mt-12 max-w-[700px]">
              <AppScreenshot
                darkSrc={spotlightDark}
                lightSrc={spotlightLight}
                theme={theme}
                alt={t.hero.screenshotAlt}
                shadow="spotlight"
              />
              <figcaption className="mt-4 text-center text-[12px] text-[var(--text-muted)]">
                {t.hero.screenshotCaption}
              </figcaption>
            </figure>
          </div>
        </section>

        {/* How It Works */}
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

            <div className="mt-12 space-y-12">
              {/* Pillar 1: On-Demand Smart Clipboard & Instant Secret Copy */}
              <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8 lg:grid-cols-12 lg:gap-10">
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--accent-primary)]">
                      <Zap className="h-4 w-4" strokeWidth={1.75} />
                    </div>
                    <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.01em]">
                      {t.workflow.hotkeyTitle}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                      {t.workflow.hotkeyBody}
                    </p>
                  </div>

                  <div className="mt-6 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
                    <div className="flex items-center justify-between gap-4 py-3">
                      <span className="text-[13px] text-[var(--text-secondary)]">
                        {t.workflow.hotkey1Desc}
                      </span>
                      <KbdShortcut keys={['cmd', 'K']} size="md" tone="strong" />
                    </div>
                    <div className="flex items-center justify-between gap-4 py-3">
                      <span className="text-[13px] text-[var(--text-secondary)]">
                        {t.workflow.hotkey2Desc}
                      </span>
                      <KbdShortcut keys={['cmd', 'shift', 'V']} size="md" tone="accent" />
                    </div>
                    <div className="flex items-center justify-between gap-4 py-3">
                      <span className="text-[13px] text-[var(--text-secondary)]">
                        {t.workflow.hotkey3Desc}
                      </span>
                      <KbdShortcut keys={['enter', 'Enter']} size="md" tone="accent" />
                    </div>
                  </div>
                </div>

                <figure className="lg:col-span-7">
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-desktop)] p-3 sm:p-5">
                    <AppScreenshot
                      darkSrc={spotlightInstantDark}
                      lightSrc={spotlightInstantLight}
                      theme={theme}
                      alt={t.workflow.instantShotAlt}
                      shadow="window"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-center text-[12px] text-[var(--text-muted)]">
                    {t.workflow.instantShotCaption}
                  </figcaption>
                </figure>
              </div>

              {/* Pillar 2: Two-Tier Spotlight Shell & All Tools Catalog */}
              <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8 lg:grid-cols-12 lg:gap-10">
                <figure className="order-2 lg:order-1 lg:col-span-7">
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-desktop)] p-3 sm:p-5">
                    <AppScreenshot
                      darkSrc={allToolsDark}
                      lightSrc={allToolsLight}
                      theme={theme}
                      alt={t.workflow.allToolsShotAlt}
                      shadow="window"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-center text-[12px] text-[var(--text-muted)]">
                    {t.workflow.allToolsShotCaption}
                  </figcaption>
                </figure>

                <div className="order-1 flex flex-col justify-between lg:order-2 lg:col-span-5">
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
                    <div className="flex flex-col gap-1 py-3.5">
                      <span className="font-mono-tabular text-xs font-medium text-[var(--accent-primary-text)]">
                        {t.workflow.tier1Label}
                      </span>
                      <span className="text-[13px] text-[var(--text-secondary)]">
                        {t.workflow.tier1Tools}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1 py-3.5">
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
          </div>
        </section>

        {/* Dedicated Disk & Dev Cleaner Feature Section */}
        <section
          id="cleaner"
          className="border-b border-[var(--border-subtle)] bg-[var(--bg-desktop)] px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-[1160px]">
            <div className="max-w-[68ch]">
              <h2 className="text-[28px] font-bold leading-[1.18] tracking-[-0.02em] sm:text-[34px]">
                {t.cleaner.heading}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-[var(--text-secondary)]">
                {t.cleaner.lead}
              </p>
            </div>

            {/* Primary Showcase: Global Caches & System Trash */}
            <div className="mt-10 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
              <div className="border-b border-[var(--border-subtle)] px-6 py-5 sm:px-8">
                <div className="flex items-start gap-3">
                  <span
                    className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border"
                    style={{
                      backgroundColor: 'var(--cat-sys-soft)',
                      borderColor: 'var(--cat-sys-border)',
                      color: 'var(--cat-sys-icon)',
                    }}
                  >
                    <Eraser className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <div className="max-w-[74ch]">
                    <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                      {t.cleaner.cachesTitle}
                    </h3>
                    <p className="mt-1 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                      {t.cleaner.cachesBody}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[var(--bg-canvas)] p-4 sm:p-7">
                <div className="mx-auto max-w-[1000px]">
                  <AppScreenshot
                    darkSrc={cleanerCachesDark}
                    lightSrc={cleanerCachesLight}
                    theme={theme}
                    alt={t.cleaner.cachesShotAlt}
                    shadow="window"
                  />
                </div>
              </div>
            </div>

            {/* Secondary Showcase Pair: Module Scanner + Directory Inspector */}
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                <div className="border-b border-[var(--border-subtle)] p-6">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--accent-primary)]">
                      <FolderSearch className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                      {t.cleaner.modulesTitle}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[var(--text-secondary)]">
                    {t.cleaner.modulesBody}
                  </p>
                </div>
                <div className="flex-1 bg-[var(--bg-canvas)] p-4 sm:p-5">
                  <AppScreenshot
                    darkSrc={cleanerModulesDark}
                    lightSrc={cleanerModulesLight}
                    theme={theme}
                    alt={t.cleaner.modulesShotAlt}
                    shadow="window"
                  />
                </div>
              </div>

              <div className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                <div className="border-b border-[var(--border-subtle)] p-6">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--accent-primary)]">
                      <ListTree className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                      {t.cleaner.inspectorTitle}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[var(--text-secondary)]">
                    {t.cleaner.inspectorBody}
                  </p>
                </div>
                <div className="flex-1 bg-[var(--bg-canvas)] p-4 sm:p-5">
                  <AppScreenshot
                    darkSrc={cleanerInspectorDark}
                    lightSrc={cleanerInspectorLight}
                    theme={theme}
                    alt={t.cleaner.inspectorShotAlt}
                    shadow="window"
                  />
                </div>
              </div>
            </div>

            {/* 3-Column Hairline Spec Strip */}
            <div className="mt-6 grid grid-cols-1 divide-y divide-[var(--border-subtle)] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] md:grid-cols-3 md:divide-x md:divide-y-0">
              {t.cleaner.highlights.map((item, idx) => (
                <div key={item.label} className="p-6">
                  <div className="flex items-center gap-2">
                    {idx === 0 ? (
                      <ShieldCheck className="h-4 w-4 text-[var(--state-success)]" strokeWidth={1.75} />
                    ) : idx === 1 ? (
                      <Sparkles className="h-4 w-4 text-[var(--accent-primary)]" strokeWidth={1.75} />
                    ) : (
                      <Clock className="h-4 w-4 text-[var(--text-secondary)]" strokeWidth={1.75} />
                    )}
                    <h4 className="text-[14px] font-semibold text-[var(--text-primary)]">
                      {item.label}
                    </h4>
                  </div>
                  <p className="mt-2 text-[13px] leading-[1.55] text-[var(--text-secondary)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Built-In Tools Catalog */}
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
                className="flex flex-wrap items-center gap-2 self-start md:self-end"
                role="tablist"
                aria-label="Filter tools"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={toolFilter === 'all'}
                  onClick={() => setToolFilter('all')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    toolFilter === 'all'
                      ? 'border-transparent bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>{t.toolsSection.filterAll}</span>
                  <span
                    className={`font-mono-tabular text-[11px] ${
                      toolFilter === 'all'
                        ? 'text-[var(--pill-active-count)]'
                        : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {TOOLS.length}
                  </span>
                </button>
                {TOOL_CATEGORIES.map((category) => {
                  const active = toolFilter === category.id;
                  const count = TOOLS.filter((item) => item.category === category.id).length;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setToolFilter(category.id)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                        active
                          ? 'border-transparent bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: `var(${category.dotVar})` }}
                        aria-hidden="true"
                      />
                      <span>{category.label[lang]}</span>
                      <span
                        className={`font-mono-tabular text-[11px] ${
                          active ? 'text-[var(--pill-active-count)]' : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8">
              {(toolFilter === 'all'
                ? TOOL_CATEGORIES
                : TOOL_CATEGORIES.filter((c) => c.id === toolFilter)
              ).map((category, index) => {
                const groupTools = visibleTools.filter((tool) => tool.category === category.id);
                if (groupTools.length === 0) return null;
                return (
                  <div
                    key={category.id}
                    className={index > 0 ? 'mt-7 border-t border-[var(--border-subtle)] pt-7' : ''}
                  >
                    <div className="mb-4 flex items-center gap-2">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: `var(${category.dotVar})` }}
                        aria-hidden="true"
                      />
                      <h3 className="text-[14px] font-semibold tracking-tight text-[var(--text-primary)]">
                        {category.label[lang]}
                      </h3>
                      <span className="font-mono-tabular text-[12px] text-[var(--text-muted)]">
                        {groupTools.length}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                      {groupTools.map((tool) => {
                        const cat = TOOL_CATEGORY_MAP[tool.category];
                        return (
                          <article
                            key={tool.id}
                            className="flex flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]"
                          >
                            <div className="flex items-start gap-3">
                              <div
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                                style={{
                                  backgroundColor: `var(${cat.softVar})`,
                                  borderColor: `var(${cat.borderVar})`,
                                  color: `var(${cat.iconVar})`,
                                }}
                              >
                                <ToolIcon id={tool.id} className="h-[18px] w-[18px]" />
                              </div>
                              <div className="min-w-0">
                                <h4 className="text-[14px] font-semibold leading-snug text-[var(--text-primary)]">
                                  {tool.name}
                                </h4>
                                <p className="mt-1 text-[13px] leading-[1.45] text-[var(--text-secondary)]">
                                  {tool.description[lang]}
                                </p>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Privacy & Performance */}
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
                  className="grid grid-cols-1 gap-3 p-6 sm:px-8 md:grid-cols-[220px_1fr] md:items-start"
                >
                  <span className="text-[13px] font-medium text-[var(--text-muted)]">
                    {row.label}
                  </span>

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

        {/* Coming Next */}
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

            <div className="mt-8 divide-y divide-[var(--border-subtle)] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
              {t.roadmap.items.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col gap-1.5 p-6 sm:px-8 md:flex-row md:items-center md:justify-between md:gap-8"
                >
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 shrink-0 text-[var(--text-muted)]" strokeWidth={1.75} />
                    <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-[14px] text-[var(--text-secondary)] md:text-right">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Live Releases from GitHub */}
        <ReleasesSection lang={lang} />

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
                  <span className="inline-flex items-center gap-1.5 rounded bg-[var(--accent-primary-soft)] px-2.5 py-1 font-medium text-[var(--accent-primary-text)]">
                    <Check className="h-3 w-3" strokeWidth={2} />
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
                  href={GITHUB_REPO_URL}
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
      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-6 sm:px-8">
        <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <span className="font-mono-tabular text-[11.5px] text-[var(--text-muted)]">
            © 2026 Sasanqua
          </span>
          <a
            href={GITHUB_ORG_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="inline-flex items-center justify-center text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <Github className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}

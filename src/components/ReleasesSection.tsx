import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, FileCheck2, Package, Tag } from 'lucide-react';
import {
  COPY,
  GITHUB_RELEASES_API_URL,
  GITHUB_RELEASES_URL,
  type Lang,
} from '../data/content';

interface GitHubReleaseAsset {
  id: number;
  name: string;
  size: number;
  browser_download_url: string;
}

interface GitHubRelease {
  id: number;
  tag_name: string;
  name: string | null;
  html_url: string;
  draft: boolean;
  prerelease: boolean;
  published_at: string | null;
  assets: GitHubReleaseAsset[];
}

type FetchState =
  | { status: 'loading' }
  | { status: 'ready'; releases: GitHubRelease[] }
  | { status: 'fallback' };

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '—';
  const units = ['B', 'KB', 'MB', 'GB'];
  let value = bytes;
  let idx = 0;
  while (value >= 1024 && idx < units.length - 1) {
    value /= 1024;
    idx += 1;
  }
  return `${value >= 10 || idx === 0 ? value.toFixed(1) : value.toFixed(2)} ${units[idx]}`;
}

function formatDate(iso: string | null, lang: Lang): string {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat(lang === 'vi' ? 'vi-VN' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

function isChecksumAsset(name: string): boolean {
  return /sha256|checksum/i.test(name);
}

function isWindowsAsset(name: string): boolean {
  const lower = name.toLowerCase();
  return (
    lower.endsWith('.exe') ||
    lower.endsWith('.msi') ||
    (lower.includes('win') && lower.endsWith('.zip'))
  );
}

function describeAsset(
  name: string,
  t: (typeof COPY)[Lang]['releases'],
): { platform: string; priority: number } {
  const lower = name.toLowerCase();
  if (lower.endsWith('.dmg')) {
    if (lower.includes('universal')) {
      return { platform: t.macUniversal, priority: 1 };
    }
    if (lower.includes('x64') || lower.includes('x86_64')) {
      return { platform: t.macIntel, priority: 2 };
    }
    return { platform: t.macAppleSilicon, priority: 0 };
  }
  if (lower.includes('win') && lower.endsWith('.zip')) {
    return { platform: t.winPortable, priority: 3 };
  }
  if (lower.endsWith('.exe') || lower.endsWith('.msi')) {
    return { platform: t.winInstaller, priority: 4 };
  }
  if (lower.endsWith('.appimage') || lower.endsWith('.deb') || lower.endsWith('.rpm')) {
    return { platform: t.linuxPackage, priority: 5 };
  }
  return { platform: t.otherAsset, priority: 9 };
}

export function ReleasesSection({ lang }: { lang: Lang }) {
  const [state, setState] = useState<FetchState>({ status: 'loading' });
  const t = COPY[lang].releases;

  useEffect(() => {
    const controller = new AbortController();

    fetch(GITHUB_RELEASES_API_URL, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<GitHubRelease[]>;
      })
      .then((data) => {
        const published = Array.isArray(data) ? data.filter((r) => !r.draft) : [];
        if (published.length === 0) {
          setState({ status: 'fallback' });
        } else {
          setState({ status: 'ready', releases: published });
        }
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setState({ status: 'fallback' });
      });

    return () => controller.abort();
  }, []);

  const latest = state.status === 'ready' ? state.releases[0] : null;
  const previous = state.status === 'ready' ? state.releases.slice(1) : [];

  const installerAssets = latest
    ? latest.assets
        .filter((asset) => !isChecksumAsset(asset.name) && !isWindowsAsset(asset.name))
        .sort(
          (a, b) =>
            describeAsset(a.name, t).priority - describeAsset(b.name, t).priority,
        )
    : [];

  const checksumAsset = latest
    ? latest.assets.find((asset) => isChecksumAsset(asset.name)) ?? null
    : null;

  return (
    <section
      id="releases"
      className="scroll-mt-[60px] border-b border-[var(--border-subtle)] bg-[var(--bg-desktop)] px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px]">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-[66ch]">
            <h2 className="text-[28px] font-bold leading-[1.18] tracking-[-0.02em] sm:text-[34px]">
              {t.heading}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-[var(--text-secondary)]">
              {t.lead}
            </p>
          </div>

          <a
            href={GITHUB_RELEASES_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 self-start text-[13px] font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] sm:self-end"
          >
            <span>{t.allReleasesLink}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" strokeWidth={1.75} />
          </a>
        </div>

        {state.status === 'loading' && (
          <div
            aria-busy="true"
            className="mt-8 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
          >
            <div className="border-b border-[var(--border-subtle)] px-6 py-5 sm:px-8">
              <div className="h-5 w-44 animate-pulse rounded bg-[var(--bg-surface)]" />
            </div>
            <div className="divide-y divide-[var(--border-subtle)]">
              {[0, 1].map((idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-4 px-6 py-5 sm:px-8"
                >
                  <div className="space-y-2">
                    <div className="h-4 w-48 animate-pulse rounded bg-[var(--bg-surface)]" />
                    <div className="h-3.5 w-64 animate-pulse rounded bg-[var(--bg-inset)]" />
                  </div>
                  <div className="h-9 w-28 animate-pulse rounded-md bg-[var(--bg-surface)]" />
                </div>
              ))}
            </div>
          </div>
        )}

        {state.status === 'fallback' && (
          <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-[60ch]">
              <div className="flex items-center gap-2.5">
                <Package className="h-4 w-4 text-[var(--text-secondary)]" strokeWidth={1.75} />
                <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                  {t.emptyTitle}
                </h3>
              </div>
              <p className="mt-2 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                {t.emptyBody}
              </p>
            </div>
            <a
              href={GITHUB_RELEASES_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-md bg-[var(--text-primary)] px-4 text-[13.5px] font-semibold text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
            >
              <Download className="h-4 w-4" strokeWidth={2} />
              <span>{t.openReleasesCta}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
            </a>
          </div>
        )}

        {latest && (
          <>
            <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] px-6 py-5 sm:px-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Tag className="h-4 w-4 text-[var(--text-muted)]" strokeWidth={1.75} />
                  <h3 className="font-mono-tabular text-[16px] font-semibold text-[var(--text-primary)]">
                    {latest.name || latest.tag_name}
                  </h3>
                  <span
                    className={`font-mono-tabular inline-flex items-center rounded px-2 py-0.5 text-[11px] font-medium ${
                      latest.prerelease
                        ? 'bg-[var(--state-warning-soft)] text-[var(--state-warning)]'
                        : 'bg-[var(--state-success-soft)] text-[var(--state-success)]'
                    }`}
                  >
                    {latest.prerelease ? t.prereleaseBadge : t.latestBadge}
                  </span>
                  <span className="font-mono-tabular text-[12px] text-[var(--text-muted)]">
                    {t.publishedOn} {formatDate(latest.published_at, lang)}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-[12.5px]">
                  {checksumAsset && (
                    <a
                      href={checksumAsset.browser_download_url}
                      className="font-mono-tabular inline-flex items-center gap-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                    >
                      <FileCheck2 className="h-3.5 w-3.5 text-[var(--text-muted)]" strokeWidth={1.75} />
                      <span>{t.checksumLabel}</span>
                    </a>
                  )}
                  <a
                    href={latest.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[var(--accent-primary-text)] transition-opacity hover:opacity-85"
                  >
                    <span>{t.viewOnGithub}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>
                </div>
              </div>

              {installerAssets.length > 0 ? (
                <div className="divide-y divide-[var(--border-subtle)]">
                  {installerAssets.map((asset) => {
                    const meta = describeAsset(asset.name, t);
                    return (
                      <div
                        key={asset.id}
                        className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8"
                      >
                        <div className="min-w-0">
                          <div className="text-[14px] font-semibold text-[var(--text-primary)]">
                            {meta.platform}
                          </div>
                          <div className="font-mono-tabular mt-0.5 truncate text-[12px] text-[var(--text-muted)]">
                            {asset.name}
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-4">
                          <span className="font-mono-tabular text-[12px] text-[var(--text-secondary)]">
                            {formatBytes(asset.size)}
                          </span>
                          <a
                            href={asset.browser_download_url}
                            className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[var(--text-primary)] px-3.5 text-[13px] font-semibold text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
                          >
                            <Download className="h-3.5 w-3.5" strokeWidth={2} />
                            <span>{t.downloadBtn}</span>
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="px-6 py-5 text-[13.5px] text-[var(--text-secondary)] sm:px-8">
                  <a
                    href={latest.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[var(--accent-primary-text)] hover:underline"
                  >
                    <span>{t.openReleasesCta}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>
                </div>
              )}
            </div>

            {previous.length > 0 && (
              <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                <div className="border-b border-[var(--border-subtle)] px-6 py-3.5 sm:px-8">
                  <h4 className="text-[13px] font-semibold text-[var(--text-secondary)]">
                    {t.previousHeading}
                  </h4>
                </div>
                <div className="divide-y divide-[var(--border-subtle)]">
                  {previous.map((rel) => (
                    <a
                      key={rel.id}
                      href={rel.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between gap-4 px-6 py-3.5 transition-colors hover:bg-[var(--bg-surface-hover)] sm:px-8"
                    >
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono-tabular text-[13.5px] font-semibold text-[var(--text-primary)]">
                          {rel.tag_name}
                        </span>
                        <span className="font-mono-tabular text-[12px] text-[var(--text-muted)]">
                          {formatDate(rel.published_at, lang)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[12px] text-[var(--text-secondary)]">
                        <span className="font-mono-tabular">
                          {rel.assets.length} {t.assetsCount}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" strokeWidth={1.75} />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

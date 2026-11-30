---
name: Sasanqua Web
description: Matte obsidian product landing page inheriting Sasanqua's desktop workbench visual system.
colors:
  obsidian-desktop: "#0C0D0F"
  obsidian-canvas: "#141517"
  obsidian-surface: "#1E2024"
  obsidian-hover: "#25282E"
  obsidian-active: "#2B2F37"
  obsidian-elevated: "#1A1C20"
  obsidian-inset: "#101113"
  obsidian-border: "#2B2E35"
  obsidian-border-strong: "#3B404A"
  ink-primary: "#F2F4F8"
  ink-secondary: "#A8B0BE"
  ink-muted: "#939CAE"
  daylight-desktop: "#E8EAEE"
  daylight-canvas: "#F3F4F6"
  daylight-surface: "#FFFFFF"
  daylight-border: "#DCDFE5"
  daylight-ink: "#14161A"
  signal-cyan: "#38BDF8"
  signal-cyan-light: "#0284C7"
  verified-emerald: "#34D399"
  caution-amber: "#FBBF24"
  danger-coral: "#F87171"
typography:
  display:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "52px"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  display-mobile:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "36px"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  section-heading:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "34px"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "-0.02em"
  section-heading-mobile:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "-0.02em"
  cta-heading:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  cta-heading-mobile:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  subheading:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.3
  lead:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  card-heading:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.35
  body:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  ui-title:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.4
  ui-body:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.45
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.5
    fontFeature: "tnum"
  mono-meta:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "11.5px"
    fontWeight: 500
    lineHeight: 1.4
    fontFeature: "tnum"
  mono-label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.25
    fontFeature: "tnum"
  mono-badge:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "10.5px"
    fontWeight: 600
    lineHeight: 1.2
    fontFeature: "tnum"
  mono-micro:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "10px"
    fontWeight: 500
    lineHeight: 1.2
    fontFeature: "tnum"
rounded:
  xs: "4px"
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  pill: "9999px"
---

# Design System: Sasanqua Web

## Overview

Sasanqua's marketing landing page inherits the exact visual system of the desktop application (`app/DESIGN.md` — **"The Matte Obsidian Workbench"**) and adapts its typography scale and pacing to a Persuade surface. Rather than using SaaS gradient blobs, decorative grids, fake reactive mockups, or fabricated metrics, the hero stage and feature sections elevate real 2x Retina static screenshots of Sasanqua's Spotlight launcher, Instant Secret Copy, All Tools catalog (5 categories / 9 tools), and Disk & Dev Cleaner (Global Caches, Module Scanner, and Directory Inspector) directly on the matte obsidian desktop ground (`#0C0D0F` dark / `#E8EAEE` light), switching cleanly between Dark and Light captures with the page theme.

## Color & Depth Rules

- **State-Only Accent Rule:** Resting chrome remains strictly monochrome neutral. Signal Cyan (`#38BDF8` / `#0284C7`) activates only for keyboard focus, Smart Clipboard Detection hits, and active selections; Verified Emerald (`#34D399` / `#15803D`) indicates `RAM ONLY`, `VERIFIED MATCH`, and shipped v0.1 status; Caution Amber (`#FBBF24` / `#B45309`) marks regex capture groups and schedule windows.
- **Flat-Interior, Lifted-Shell Depth:** Ambient shadow (`--shadow-spotlight`, `--shadow-window`) is reserved strictly for the lifted Sasanqua app icon and interactive desktop shell window. Interior lists, decoded key-value tables, and privacy specifications use `1px` hairline `divide-y` rules with zero nested bordered cards.
- **Bilingual & Dual-Theme Parity:** Both Dark (default) and Light modes maintain WCAG AA contrast via `ThemePill` (`58px × 32px`), and both English (default) and Vietnamese copy share identical visual hierarchy via the header `EN / VI` segmented toggle.

## Typography & Assets

- **Self-Hosted Fonts:** `@fontsource/public-sans` (400/500/600/700) and `@fontsource/jetbrains-mono` (400/500/600) bundled directly into `dist/` with zero external font requests.
- **Tabular Numerics:** All hashes, timestamps, confidence percentages, cron schedules, and version tags use `.font-mono-tabular` (`font-variant-numeric: tabular-nums`).
- **Zero-Kicker Rule:** Section headings carry their own weight without eyebrow/kicker labels above them.
- **Official Brand Mark:** `src/assets/sasanqua-logo.png` (copied from `app/src/assets/sasanqua-logo.png`, matte charcoal squircle with camellia sasanqua petals and deep teal leaves).

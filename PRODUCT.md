# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Vite + React + TypeScript + Tailwind CSS v4 (matching the `app/` desktop frontend stack with self-hosted `Public Sans` and `JetBrains Mono` fonts via `@fontsource`, building to static `dist/` deployable to GitHub Pages, Cloudflare Pages, or Vercel).

## Users
Software developers evaluating Sasanqua as a daily offline desktop toolkit (and engineering peers/reviewers exploring the project as a portfolio & open-source release) who work alongside an IDE and terminal and want fast, privacy-safe micro-utilities without ad-heavy or untrusted browser tools.

## Product Purpose
The official marketing and download landing page for **Sasanqua** — a cross-platform desktop developer toolkit (macOS, Windows, Linux) built with Tauri v2 (Rust + React/TS + CodeMirror 6). Success means visitors immediately understand Sasanqua's Two-Tier Spotlight Shell, zero-polling Smart Clipboard Detection, and RAM-only privacy architecture, experience it live in an interactive preview, and click to download the macOS DMG release (with Windows/Linux clearly marked Coming soon) or explore the repository at `github.com/getsasanqua`.

## Positioning
Privacy-safe Smart Clipboard Detection with zero background clipboard polling: clipboard contents are read strictly on demand via two global hotkeys (`⌘K` Command Palette ranked by clipboard-pattern matches, `⌘⇧V` Smart-Open jumping directly into the highest-confidence tool pre-filled), backed by native Rust performance (OS CSPRNG, streaming large-file checksums) and RAM-only ephemeral tool inputs that clear on quit.

## Operating Context
- Bilingual landing page (**EN / VI toggle** in the top navigation bar; English by default, switchable to Vietnamese at any time).
- Supports both **Dark mode** (default, Matte Obsidian Workbench) and **Light mode** (Crisp Daylight Workbench) via Sasanqua's signature tactile `ThemePill` toggle.
- Primary proof is an **Interactive Live Preview** right on the landing page: visitors can trigger real clipboard samples (UUIDv7, Unix timestamp, Cron expression, SHA-256 hash, Regex pattern) to see Smart Clipboard Detection match instantaneously, switch between the compact Spotlight launcher and the Expanded Catalog view, and toggle Dark/Light themes live.
- Must remain truthful: no fabricated user counts, testimonials, synthetic benchmarks, or commercial pricing claims.

## Capabilities and Constraints
- **Phase 1 MVP (8 tools across 2 categories):**
  - *Generators & Crypto:* UUID / ULID / NanoID (bulk generation + UUIDv7/ULID timestamp inspection), Hash & HMAC (MD5, SHA-1/256/512, HMAC + drag-and-drop large file streaming checksums in Rust), Password & Secret Generator (Rust CSPRNG, entropy meter, saved presets), QR Code Generator (ECC levels, PNG/SVG export).
  - *Text, Regex & Time:* Regex Tester (live match & capture-group highlighting, replace mode, cheatsheet), Text Diff (side-by-side & inline via CodeMirror 6 Merge), Unix Timestamp & Timezone Converter (sec/ms/ns, ISO-8601, relative time, multi-timezone), Cron Expression Parser (natural-language explanation + next N scheduled runs).
- **Phase 2 Roadmap (clearly labeled as upcoming, not shipped):** Data Formatters & Converters (JSON, YAML, TOML, XML, CSV, SQL), Encoders & Auth (Base64, URL, HTML Entities, JWT Decoder/Debugger), cross-platform CI build matrix for Windows (NSIS/MSI) and Linux (AppImage/deb).
- **Platform availability:** macOS DMG release primary download; Windows and Linux explicitly marked Coming soon.
- **Extensibility & Architecture:** Built-in modular Tool Registry + `Send output to...` (`PipeMenu`) cross-tool handoff in ephemeral RAM; local JSON/SQLite storage for settings/favorites/presets only; active inputs stay in RAM and wipe on quit.
- **Zero-telemetry ethos:** Self-hosted fonts (`Public Sans`, `JetBrains Mono`) and local assets so the landing page itself honors Sasanqua's clean, fast, zero-bloat craft.

## Brand Commitments
- Official brand name: `Sasanqua` (GitHub: `github.com/getsasanqua`, bundle ID: `com.getsasanqua.app`).
- Official app icon / floral emblem: `/Users/anhht/gits/GitHub/Sasanqua-Project/app/src/assets/sasanqua-logo.png` (matte charcoal squircle with camellia sasanqua petals and deep teal leaves).
- Established visual world inherited from `app/DESIGN.md` (**"The Matte Obsidian Workbench"**):
  - Dark surfaces (`#0C0D0F` desktop, `#141517` canvas, `#1E2024` surface, `#101113` inset, `#2B2E35` 1px hairline seams) + crisp Daylight counterpart (`#F3F4F6` canvas, `#FFFFFF` surface, `#DCDFE5` border, `#14161A` ink).
  - State-only semantic accents: Signal Cyan (`#38BDF8` dark / `#0284C7` light), Verified Emerald (`#34D399`), Caution Amber (`#FBBF24`), Danger Coral (`#F87171`).
  - Typography: `Public Sans` + `JetBrains Mono` (`tabular-nums`).
  - Signature rules: Flat-interior 1px hairline seams, State-Only Accent Rule, Tabular Data Rule, Zero-Kicker Rule, no gradient text or decorative neon glows.

## Evidence on Hand
- Complete Tauri v2 desktop application codebase, `app/DESIGN.md`, `app/PRODUCT.md`, and official high-res color icon (`app/src/assets/sasanqua-logo.png`).
- Real Phase 1 tool list, real Rust + React/TS + CodeMirror 6 architecture, and real keyboard/privacy mechanics.
- No external testimonials, download counts, star counts, or third-party press — must never be fabricated.

## Product Principles
1. **Show the mechanism, don't hype it:** Let visitors feel Spotlight + Smart Clipboard Detection directly in the browser instead of reading marketing clichés.
2. **Same craft as the desktop app:** Share Sasanqua's exact matte obsidian & daylight tokens, 1px hairline discipline, and tabular mono precision.
3. **Radical honesty:** Clearly distinguish Phase 1 shipped tools & macOS DMG from Phase 2 roadmap & Windows/Linux Coming soon; never invent social proof.
4. **Bilingual parity:** Both English and Vietnamese copy read naturally for engineers without awkward literal translations.
5. **Fast and self-contained:** Self-hosted fonts, crisp responsive layout, keyboard-accessible interactive demo, and clean static build.

## Accessibility & Inclusion
- WCAG AA contrast across both Dark and Light modes.
- Full keyboard operability for the interactive Spotlight / Smart Detect preview, theme toggle, and language toggle.
- Respects `prefers-reduced-motion` on all transitions and shell morph animations.

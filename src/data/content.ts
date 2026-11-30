import type { ShortcutToken } from '../components/ShortcutKeys';

export type Lang = 'en' | 'vi';

export type ToolCategory = 'encoding' | 'generators' | 'text' | 'time' | 'system';

export interface ToolCategoryMeta {
  id: ToolCategory;
  label: Record<Lang, string>;
  dotVar: string;
  iconVar: string;
  softVar: string;
  borderVar: string;
}

export const TOOL_CATEGORIES: ToolCategoryMeta[] = [
  {
    id: 'encoding',
    label: { en: 'Encoding & Hashing', vi: 'Mã hóa & Băm' },
    dotVar: '--cat-hash-dot',
    iconVar: '--cat-hash-icon',
    softVar: '--cat-hash-soft',
    borderVar: '--cat-hash-border',
  },
  {
    id: 'generators',
    label: { en: 'Generators', vi: 'Sinh mã' },
    dotVar: '--cat-gen-dot',
    iconVar: '--cat-gen-icon',
    softVar: '--cat-gen-soft',
    borderVar: '--cat-gen-border',
  },
  {
    id: 'text',
    label: { en: 'Text', vi: 'Văn bản' },
    dotVar: '--cat-text-dot',
    iconVar: '--cat-text-icon',
    softVar: '--cat-text-soft',
    borderVar: '--cat-text-border',
  },
  {
    id: 'time',
    label: { en: 'Time & Date', vi: 'Thời gian' },
    dotVar: '--cat-time-dot',
    iconVar: '--cat-time-icon',
    softVar: '--cat-time-soft',
    borderVar: '--cat-time-border',
  },
  {
    id: 'system',
    label: { en: 'System', vi: 'Hệ thống' },
    dotVar: '--cat-sys-dot',
    iconVar: '--cat-sys-icon',
    softVar: '--cat-sys-soft',
    borderVar: '--cat-sys-border',
  },
];

export const TOOL_CATEGORY_MAP: Record<ToolCategory, ToolCategoryMeta> = TOOL_CATEGORIES.reduce(
  (acc, cat) => {
    acc[cat.id] = cat;
    return acc;
  },
  {} as Record<ToolCategory, ToolCategoryMeta>,
);

export interface ToolItem {
  id: string;
  name: string;
  category: ToolCategory;
  categoryLabel: Record<Lang, string>;
  description: Record<Lang, string>;
  shortcut: readonly ShortcutToken[];
}

export const GITHUB_ORG_URL = 'https://github.com/getsasanqua';
export const GITHUB_REPO_URL = 'https://github.com/getsasanqua/sasanqua';
export const GITHUB_RELEASES_URL = 'https://github.com/getsasanqua/sasanqua/releases';
export const GITHUB_RELEASES_API_URL =
  'https://api.github.com/repos/getsasanqua/sasanqua/releases?per_page=5';

export const TOOLS: ToolItem[] = [
  {
    id: 'hash',
    name: 'Hash & HMAC',
    category: 'encoding',
    categoryLabel: { en: 'Encoding & Hashing', vi: 'Mã hóa & Băm' },
    description: {
      en: 'Compute MD5, SHA-1/256/512, HMAC digests and verify large file checksums.',
      vi: 'Tính MD5, SHA-1/256/512, HMAC và kiểm tra checksum cho file dung lượng lớn.',
    },
    shortcut: ['cmd', '6'],
  },
  {
    id: 'uuid',
    name: 'UUID / ULID / NanoID',
    category: 'generators',
    categoryLabel: { en: 'Generators', vi: 'Sinh mã' },
    description: {
      en: 'Bulk generate IDs and decode embedded timestamps from UUIDv7 or ULID.',
      vi: 'Sinh hàng loạt ID và giải mã mốc thời gian nhúng trong UUIDv7 hoặc ULID.',
    },
    shortcut: ['cmd', '3'],
  },
  {
    id: 'password',
    name: 'Password & Secret Generator',
    category: 'generators',
    categoryLabel: { en: 'Generators', vi: 'Sinh mã' },
    description: {
      en: 'Generate passwords, JWT secrets (Base64URL), API keys, and hex keys—or copy instantly from Spotlight.',
      vi: 'Sinh mật khẩu, JWT secret (Base64URL), API key và khóa hex—hoặc tạo & copy tức thì ngay từ Spotlight.',
    },
    shortcut: ['cmd', '4'],
  },
  {
    id: 'qr',
    name: 'QR Code Generator',
    category: 'generators',
    categoryLabel: { en: 'Generators', vi: 'Sinh mã' },
    description: {
      en: 'Configurable error-correction levels with instant PNG and SVG export.',
      vi: 'Tùy chỉnh mức sửa lỗi ECC, xem trực tiếp và xuất nhanh định dạng PNG hoặc SVG.',
    },
    shortcut: ['cmd', '5'],
  },
  {
    id: 'regex',
    name: 'Regex Tester',
    category: 'text',
    categoryLabel: { en: 'Text', vi: 'Văn bản' },
    description: {
      en: 'Test patterns with live capture-group highlights, replace mode, and cheatsheet.',
      vi: 'Kiểm thử regex với tô sáng nhóm capture trực tiếp, chế độ thay thế và bảng tra.',
    },
    shortcut: ['cmd', '7'],
  },
  {
    id: 'diff',
    name: 'Text Diff',
    category: 'text',
    categoryLabel: { en: 'Text', vi: 'Văn bản' },
    description: {
      en: 'Compare code or text side-by-side and inline with clear change highlights.',
      vi: 'So sánh mã nguồn hoặc văn bản song song và gộp dòng sắc nét.',
    },
    shortcut: ['cmd', '8'],
  },
  {
    id: 'timestamp',
    name: 'Unix Timestamp',
    category: 'time',
    categoryLabel: { en: 'Time & Date', vi: 'Thời gian' },
    description: {
      en: 'Convert seconds, ms, ns, ISO-8601 dates, relative time, and timezones.',
      vi: 'Chuyển đổi giây, ms, ns, chuẩn ISO-8601, thời gian tương đối và nhiều múi giờ.',
    },
    shortcut: ['cmd', '1'],
  },
  {
    id: 'cron',
    name: 'Cron Parser',
    category: 'time',
    categoryLabel: { en: 'Time & Date', vi: 'Thời gian' },
    description: {
      en: 'Plain-English schedule explanations with upcoming execution times.',
      vi: 'Diễn giải biểu thức cron rõ ràng kèm danh sách các mốc chạy kế tiếp.',
    },
    shortcut: ['cmd', '2'],
  },
  {
    id: 'cleaner',
    name: 'Disk & Dev Cleaner',
    category: 'system',
    categoryLabel: { en: 'System', vi: 'Hệ thống' },
    description: {
      en: 'Empty Trash and reclaim npm, pnpm, Rust/Cargo, Tauri, Xcode, and project module caches with directory inspection.',
      vi: 'Dọn thùng rác hệ thống và giải phóng cache npm, pnpm, Rust/Cargo, Tauri, Xcode cùng thư mục module dự án kèm trình kiểm tra chi tiết.',
    },
    shortcut: ['cmd', '9'],
  },
];

export const COPY = {
  en: {
    nav: {
      features: 'How it works',
      cleaner: 'Dev Cleaner',
      tools: 'Tools',
      privacy: 'Privacy',
      roadmap: 'Upcoming',
      releases: 'Releases',
      download: 'Download',
    },
    hero: {
      title: 'Offline developer utilities, summoned in one keystroke.',
      subtitle:
        'A fast, native desktop toolkit for macOS and Windows. Reads your clipboard only when you ask, copies secrets straight from Spotlight, reclaims gigabytes of dev caches, and keeps your data private on your machine.',
      primaryCta: 'Download Sasanqua',
      secondaryCta: 'View on GitHub',
      metaMac: 'macOS (.dmg)',
      metaWin: 'Windows (Portable .zip Preview)',
      metaLinux: 'Linux: Coming soon',
      screenshotAlt: 'Sasanqua Spotlight launcher detecting a UUIDv7 clipboard token with pinned and recent tools',
      screenshotCaption: 'Spotlight launcher with on-demand Smart Clipboard Detection, pinned shortcuts, and recent tools',
    },
    workflow: {
      heading: 'Built to stay out of your way',
      lead: 'No more juggling browser tabs, dodging ads, or pasting internal tokens into unknown websites. Sasanqua stays quiet in your menu bar or system tray until one shortcut brings up the exact tool or secret you need.',
      hotkeyTitle: 'Smart Clipboard Detection & Instant Secret Copy',
      hotkeyBody:
        'Sasanqua never polls your clipboard in the background. Press a hotkey to detect UUIDs, timestamps, cron schedules, hashes, or regexes on demand—or type jwt, api, pass, or hex directly in Spotlight to generate via OS CSPRNG and copy in one Enter.',
      hotkey1Desc: 'Open Spotlight ranked by clipboard matches (Win: Ctrl+Alt+K)',
      hotkey2Desc: 'Smart-Open clipboard directly into the matched tool (Win: Ctrl+Alt+V)',
      hotkey3Desc: 'Instant copy JWT (HS256/512 Base64URL), API key, or password',
      instantShotAlt: 'Sasanqua Spotlight typing jwt to show Instant Copy actions for 256-bit and 512-bit JWT secrets and hex keys',
      instantShotCaption: 'Type jwt, api, pass, or hex in Spotlight — Enter copies instantly, Shift+Enter customizes',
      shellTitle: 'Spotlight speed, full workspace when needed',
      shellBody:
        'Quick lookups finish right inside a compact Spotlight frame so you copy the answer and return to your editor in seconds. When you need room for Disk & Dev Cleaner, Text Diff, Regex, or Hash verification, expand smoothly into a multi-tab workspace.',
      tier1Label: 'Compact Spotlight',
      tier1Tools: 'Timestamp, UUID/ULID, Password, Cron, QR Code',
      tier2Label: 'Multi-Tab Workspace',
      tier2Tools: 'Hash & HMAC, Regex Tester, Text Diff, Disk & Dev Cleaner',
      allToolsShotAlt: 'Sasanqua All Tools catalog grouped across 5 categories including Encoding & Hashing, Generators, Text, Time & Date, and System',
      allToolsShotCaption: 'Expanded All Tools catalog grouped across 5 color-coded categories with pinned favorites',
    },
    cleaner: {
      heading: 'Disk & Dev Cleaner built for engineers',
      lead: 'Reclaim tens of gigabytes of hidden package caches, Rust/Tauri build targets, and stale dependency folders—scanned in parallel by native Rust with strict path guardrails and zero guesswork.',
      cachesTitle: 'Global Developer Caches & System Trash',
      cachesBody:
        'Scans 17 ecosystems across macOS and Windows—System Trash / Recycle Bin, npm, pnpm, Yarn, Bun, Cargo registry & git checkouts, Rustup downloads, Tauri bundler cache, Xcode DerivedData, Homebrew, Python pip/uv, Go, Gradle, Playwright, and Electron—with selective target toggles and persistent TTL scan caching.',
      cachesShotAlt: 'Sasanqua Disk & Dev Cleaner showing Global Caches & Trash with reclaimable sizes for System Trash, Cargo Registry Cache, pnpm Content Store, and npm Cache',
      modulesTitle: 'Recursive Module Scanner',
      modulesBody:
        'Drop or remember workspace roots to find heavy node_modules, target, .venv, Pods, vendor, .next, .turbo, and custom folders across monorepos. Filter by age (> 7d, > 30d, > 90d), sort by size, or group by project.',
      modulesShotAlt: 'Sasanqua Module Scanner tab listing src-tauri/target, .venv, and node_modules folders with sizes, ages, and age filters',
      inspectorTitle: 'Cache Directory Inspector',
      inspectorBody:
        'Never delete blind. Open any cache or build artifact in the built-in Directory Inspector to browse subdirectories sorted by size, reveal paths in Finder or Explorer, and clean only the exact entries you pick.',
      inspectorShotAlt: 'Sasanqua Cache Directory Inspector showing subdirectories inside Cargo Registry Cache sorted by size with Move to Trash and Permanent Delete controls',
      highlights: [
        {
          label: 'Safe Cleanup Controls',
          detail: 'Choose Permanent Delete or Move to Trash per action, always gated by an explicit confirmation modal and protected-path blocklist.',
        },
        {
          label: 'Spotlight Quick Actions',
          detail: 'Type trash, clean, or cache in Spotlight to launch Empty System Trash or Scan Dev Caches in one keystroke.',
        },
        {
          label: 'Configurable Scan Cache',
          detail: 'Enable or skip heavy ecosystems (like Xcode or Homebrew) and keep scan snapshots warm with configurable 15m–2h TTL.',
        },
      ],
    },
    toolsSection: {
      heading: 'Built-in developer tools',
      lead: 'Nine focused utilities across five categories—keyboard-navigable, offline-ready, and connected so you can send output directly from one tool to another.',
      filterAll: 'All Tools',
    },
    privacy: {
      heading: 'Private and fast by default',
      lead: 'No accounts, no tracking, and no cloud uploads. Your data never leaves your machine.',
      rows: [
        {
          label: 'Private Memory',
          title: 'Nothing sensitive written to disk',
          body: 'Only your settings, favorites, hotkeys, scan roots, and saved presets are stored locally. Active tool inputs stay strictly in memory and clear automatically when you quit.',
        },
        {
          label: 'On-Demand Clipboard',
          title: 'No background clipboard tracking',
          body: 'Your clipboard is read only at the exact moment you press a shortcut. Safe alongside 1Password, Bitwarden, and macOS Keychain.',
        },
        {
          label: 'Guarded Disk Cleanup',
          title: 'Path safety checks and explicit confirmations',
          body: 'Disk & Dev Cleaner blocks protected system and source directories, shows exact paths before removal, and lets you inspect subdirectories or switch between Move to Trash and Permanent Delete.',
        },
        {
          label: 'Native Performance',
          title: 'Instant launch, parallel disk scans, and large-file hashing',
          body: 'Lightweight Tauri + Rust footprint with fast startup, multi-threaded cache scanning, responsive side-by-side diffs, and smooth checksum verification on multi-gigabyte files.',
        },
        {
          label: 'Offline First',
          title: 'Works anywhere, zero telemetry',
          body: 'Runs completely offline from the first launch with zero analytics and zero external network requests.',
        },
      ],
    },
    roadmap: {
      heading: 'Coming next',
      lead: 'More everyday developer tools and native installers are on the way.',
      items: [
        {
          title: 'Data Formatters & Converters',
          detail: 'Format, validate, and convert JSON, YAML, TOML, XML, CSV, and SQL.',
        },
        {
          title: 'Encoders & Auth',
          detail: 'Base64 (text & image), URL encoding, HTML Entities, and JWT Debugger.',
        },
        {
          title: 'Windows Installers & Linux Packages',
          detail: 'Native installers for Windows (NSIS / MSI) alongside today’s Portable preview, plus Linux (AppImage / .deb).',
        },
      ],
    },
    releases: {
      heading: 'Releases',
      lead: 'Download verified desktop builds published directly from GitHub Releases, complete with SHA-256 checksums.',
      latestBadge: 'Latest',
      prereleaseBadge: 'Pre-release',
      publishedOn: 'Published',
      downloadBtn: 'Download',
      checksumLabel: 'Verify checksums',
      viewOnGithub: 'Release notes on GitHub',
      allReleasesLink: 'View all releases on GitHub',
      previousHeading: 'Previous releases',
      assetsCount: 'files',
      emptyTitle: 'Releases are hosted on GitHub',
      emptyBody:
        'Check the GitHub Releases page for the latest macOS (.dmg) and Windows (Portable .zip Preview) installers and SHA-256 checksums.',
      openReleasesCta: 'Open GitHub Releases',
      macAppleSilicon: 'macOS · Apple Silicon',
      macIntel: 'macOS · Intel',
      macUniversal: 'macOS · Universal',
      winPortable: 'Windows · Portable Preview (x64)',
      winInstaller: 'Windows · Installer (x64)',
      linuxPackage: 'Linux · Package',
      otherAsset: 'Release asset',
    },
    cta: {
      heading: 'Keep your tokens off random websites.',
      subtitle: 'Download Sasanqua for macOS or Windows Portable Preview, or explore the project on GitHub.',
      primaryCta: 'Download Sasanqua',
      secondaryCta: 'View on GitHub',
      platformMac: 'macOS (.dmg) · Available',
      platformWin: 'Windows (.zip) · Portable Preview',
      platformLinux: 'Linux · Coming soon',
    },
  },
  vi: {
    nav: {
      features: 'Cách hoạt động',
      cleaner: 'Dọn dẹp',
      tools: 'Công cụ',
      privacy: 'Bảo mật',
      roadmap: 'Sắp ra mắt',
      releases: 'Bản phát hành',
      download: 'Tải về',
    },
    hero: {
      title: 'Bộ công cụ lập trình offline, gọi lên bằng một phím tắt.',
      subtitle:
        'Ứng dụng desktop gọn nhẹ cho macOS và Windows. Chỉ đọc clipboard khi bạn yêu cầu, tạo & copy secret ngay từ Spotlight, giải phóng hàng gigabyte cache lập trình và giữ toàn bộ dữ liệu riêng tư trên máy.',
      primaryCta: 'Tải Sasanqua',
      secondaryCta: 'Xem trên GitHub',
      metaMac: 'macOS (.dmg)',
      metaWin: 'Windows (Portable .zip Preview)',
      metaLinux: 'Linux: Sắp ra mắt',
      screenshotAlt: 'Cửa sổ Spotlight của Sasanqua nhận diện UUIDv7 từ clipboard cùng danh sách công cụ ghim và gần đây',
      screenshotCaption: 'Khung Spotlight với nhận diện Clipboard theo yêu cầu, công cụ ghim và mở gần đây',
    },
    workflow: {
      heading: 'Hòa vào nhịp code của bạn',
      lead: 'Không còn cảnh mở hàng tá tab trình duyệt, tránh quảng cáo hay dán token nội bộ lên trang web lạ. Sasanqua nằm gọn trên thanh menu hoặc khay hệ thống cho đến khi một phím tắt gọi đúng công cụ hay secret bạn cần.',
      hotkeyTitle: 'Nhận diện Clipboard & Tạo nhanh Secret tức thì',
      hotkeyBody:
        'Sasanqua không bao giờ theo dõi clipboard ngầm. Bấm phím tắt để nhận diện UUID, timestamp, cron, mã băm hay regex theo yêu cầu—hoặc gõ jwt, api, pass, hex ngay trong Spotlight để sinh bằng OS CSPRNG và copy chỉ với một phím Enter.',
      hotkey1Desc: 'Mở Spotlight xếp hạng công cụ khớp clipboard (Win: Ctrl+Alt+K)',
      hotkey2Desc: 'Mở thẳng công cụ khớp nhất và điền sẵn dữ liệu (Win: Ctrl+Alt+V)',
      hotkey3Desc: 'Copy tức thì JWT (HS256/512 Base64URL), API key hoặc mật khẩu',
      instantShotAlt: 'Spotlight của Sasanqua khi gõ jwt hiển thị các lệnh Instant Copy cho JWT Secret 256-bit, 512-bit và khóa Hex',
      instantShotCaption: 'Gõ jwt, api, pass hoặc hex trong Spotlight — Enter để copy ngay, Shift+Enter để tùy chỉnh',
      shellTitle: 'Gọn như Spotlight, rộng rãi khi cần',
      shellBody:
        'Các thao tác nhanh hoàn tất ngay trong khung Spotlight để bạn copy kết quả và quay lại editor trong vài giây. Khi cần không gian cho Disk & Dev Cleaner, Text Diff, Regex hay kiểm tra Hash, mở rộng mượt sang không gian đa tab.',
      tier1Label: 'Spotlight gọn nhẹ',
      tier1Tools: 'Timestamp, UUID/ULID, Password, Cron, QR Code',
      tier2Label: 'Không gian đa tab',
      tier2Tools: 'Hash & HMAC, Regex Tester, Text Diff, Disk & Dev Cleaner',
      allToolsShotAlt: 'Danh mục All Tools của Sasanqua chia theo 5 nhóm gồm Mã hóa & Băm, Sinh mã, Văn bản, Thời gian và Hệ thống',
      allToolsShotCaption: 'Danh mục All Tools mở rộng chia 5 nhóm theo màu cùng công cụ yêu thích đã ghim',
    },
    cleaner: {
      heading: 'Disk & Dev Cleaner thiết kế cho lập trình viên',
      lead: 'Giải phóng hàng chục gigabyte cache gói thư viện, thư mục build Rust/Tauri và module dự án lâu ngày—quét song song bằng Rust native với hàng rào bảo vệ đường dẫn chặt chẽ.',
      cachesTitle: 'Global Dev Caches & Thùng rác hệ thống',
      cachesBody:
        'Quét 17 hệ sinh thái trên macOS và Windows—Thùng rác hệ thống, npm, pnpm, Yarn, Bun, Cargo registry & git, Rustup, Tauri bundler, Xcode DerivedData, Homebrew, Python pip/uv, Go, Gradle, Playwright và Electron—tùy chọn bật/tắt từng mục tiêu và lưu đệm kết quả quét theo TTL.',
      cachesShotAlt: 'Công cụ Disk & Dev Cleaner hiển thị Global Caches & Trash với dung lượng có thể giải phóng từ System Trash, Cargo Registry Cache, pnpm Store và npm Cache',
      modulesTitle: 'Module Scanner quét đệ quy dự án',
      modulesBody:
        'Kéo thả hoặc ghi nhớ thư mục workspace để tìm nhanh node_modules, target, .venv, Pods, vendor, .next, .turbo cùng tên thư mục tùy chỉnh trong các monorepo. Lọc theo tuổi (> 7 ngày, > 30 ngày, > 90 ngày), sắp xếp theo dung lượng hoặc gom nhóm theo dự án.',
      modulesShotAlt: 'Tab Module Scanner liệt kê các thư mục src-tauri/target, .venv và node_modules kèm dung lượng, độ cũ và bộ lọc thời gian',
      inspectorTitle: 'Trình kiểm tra thư mục Cache Inspector',
      inspectorBody:
        'Không xóa mù. Mở bất kỳ mục cache hay thư mục build nào trong Directory Inspector để xem danh sách thư mục con theo dung lượng, mở vị trí trong Finder/Explorer và chỉ dọn đúng những mục bạn chọn.',
      inspectorShotAlt: 'Trình kiểm tra Cache Directory Inspector hiển thị các thư mục con trong Cargo Registry Cache sắp xếp theo dung lượng kèm nút Chuyển vào Thùng rác hoặc Xóa vĩnh viễn',
      highlights: [
        {
          label: 'Kiểm soát xóa an toàn',
          detail: 'Tùy chọn Xóa vĩnh viễn hoặc Chuyển vào Thùng rác cho từng thao tác, luôn có hộp thoại xác nhận rõ đường dẫn và danh sách chặn thư mục nhạy cảm.',
        },
        {
          label: 'Gọi nhanh từ Spotlight',
          detail: 'Gõ trash, clean hoặc cache trong Spotlight để mở ngay lệnh Dọn Thùng rác hoặc Quét Dev Cache chỉ bằng một phím tắt.',
        },
        {
          label: 'Lưu đệm kết quả theo TTL',
          detail: 'Tùy chọn bỏ qua các hệ sinh thái nặng (như Xcode, Homebrew) và giữ sẵn kết quả quét trong 15 phút – 2 giờ để mở lại tức thì.',
        },
      ],
    },
    toolsSection: {
      heading: 'Các công cụ tích hợp sẵn',
      lead: 'Chín công cụ thiết yếu thuộc năm nhóm chạy hoàn toàn offline, điều khiển trọn vẹn bằng bàn phím và nối trực tiếp kết quả giữa các công cụ.',
      filterAll: 'Tất cả',
    },
    privacy: {
      heading: 'Riêng tư và nhanh ngay từ cốt lõi',
      lead: 'Không tài khoản, không theo dõi, không gửi dữ liệu lên mạng. Mọi thứ chỉ nằm trên máy của bạn.',
      rows: [
        {
          label: 'Bộ nhớ riêng tư',
          title: 'Không ghi dữ liệu nhạy cảm xuống ổ đĩa',
          body: 'Chỉ cài đặt, danh sách yêu thích, phím tắt, thư mục quét và preset được lưu trên máy. Dữ liệu bạn dán vào các công cụ chỉ nằm trong bộ nhớ tạm và tự xóa sạch khi thoát.',
        },
        {
          label: 'Clipboard theo yêu cầu',
          title: 'Không chạy ngầm theo dõi clipboard',
          body: 'Chỉ đọc clipboard đúng thời điểm bạn bấm phím tắt. Hoạt động an toàn song song với 1Password, Bitwarden và macOS Keychain.',
        },
        {
          label: 'Dọn dẹp có hàng rào an toàn',
          title: 'Kiểm tra đường dẫn và xác nhận rõ ràng',
          body: 'Disk & Dev Cleaner chặn xóa các thư mục hệ thống và mã nguồn quan trọng, hiển thị đầy đủ đường dẫn trước khi xóa, cho phép soi thư mục con và chọn Chuyển vào Thùng rác hoặc Xóa vĩnh viễn.',
        },
        {
          label: 'Hiệu năng native',
          title: 'Khởi động tức thì, quét đĩa song song, băm file lớn mượt mà',
          body: 'Kiến trúc Tauri + Rust gọn nhẹ, khởi động nhanh, quét cache đa luồng, so sánh diff mượt mà và kiểm tra checksum nhanh ngay cả với file nhiều gigabyte.',
        },
        {
          label: 'Hoàn toàn offline',
          title: 'Dùng mọi lúc, không telemetry',
          body: 'Hoạt động 100% không cần mạng ngay từ lần mở đầu tiên, không thu thập dữ liệu phân tích hay kết nối ra ngoài.',
        },
      ],
    },
    roadmap: {
      heading: 'Sắp ra mắt',
      lead: 'Các nhóm công cụ mới và bộ cài đặt đa nền tảng đang được tiếp tục hoàn thiện.',
      items: [
        {
          title: 'Định dạng & chuyển đổi dữ liệu',
          detail: 'Định dạng, kiểm tra và chuyển đổi JSON, YAML, TOML, XML, CSV, SQL.',
        },
        {
          title: 'Mã hóa & xác thực',
          detail: 'Base64 (văn bản & ảnh), URL encoding, HTML Entities và JWT Debugger.',
        },
        {
          title: 'Bộ cài Windows & Gói Linux',
          detail: 'Bộ cài chính thức cho Windows (NSIS / MSI) bên cạnh bản Portable Preview hiện tại, cùng gói Linux (AppImage / .deb).',
        },
      ],
    },
    releases: {
      heading: 'Bản phát hành',
      lead: 'Tải trực tiếp các bản dựng desktop đã xác thực từ GitHub Releases kèm mã kiểm tra SHA-256.',
      latestBadge: 'Mới nhất',
      prereleaseBadge: 'Bản thử nghiệm',
      publishedOn: 'Phát hành',
      downloadBtn: 'Tải về',
      checksumLabel: 'Kiểm tra SHA-256',
      viewOnGithub: 'Ghi chú trên GitHub',
      allReleasesLink: 'Xem tất cả bản phát hành trên GitHub',
      previousHeading: 'Các bản trước',
      assetsCount: 'tệp',
      emptyTitle: 'Bản cài đặt được lưu trữ trên GitHub',
      emptyBody:
        'Mở trang GitHub Releases để tải bản cài đặt macOS (.dmg), Windows (Portable .zip Preview) mới nhất và mã kiểm tra SHA-256.',
      openReleasesCta: 'Mở GitHub Releases',
      macAppleSilicon: 'macOS · Apple Silicon',
      macIntel: 'macOS · Intel',
      macUniversal: 'macOS · Universal',
      winPortable: 'Windows · Bản Portable Preview (x64)',
      winInstaller: 'Windows · Bộ cài đặt (x64)',
      linuxPackage: 'Linux · Gói cài đặt',
      otherAsset: 'Tệp phát hành',
    },
    cta: {
      heading: 'Đừng dán token nội bộ lên các trang web lạ nữa.',
      subtitle: 'Tải Sasanqua cho macOS hoặc bản Windows Portable Preview, hoặc xem mã nguồn trên GitHub.',
      primaryCta: 'Tải Sasanqua',
      secondaryCta: 'Xem trên GitHub',
      platformMac: 'macOS (.dmg) · Đã có',
      platformWin: 'Windows (.zip) · Bản Portable Preview',
      platformLinux: 'Linux · Sắp ra mắt',
    },
  },
} as const;

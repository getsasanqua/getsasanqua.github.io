export type Lang = 'en' | 'vi';

export type ToolCategory = 'generators' | 'text';

export interface ToolItem {
  id: string;
  name: string;
  category: ToolCategory;
  categoryLabel: Record<Lang, string>;
  description: Record<Lang, string>;
  tier: 'inline' | 'expanded';
  engine: 'rust' | 'ts';
  shortcut: string;
}

export interface ClipboardSample {
  id: string;
  label: string;
  token: string;
  matchedToolId: string;
  matchedToolName: string;
  confidence: number;
  summary: Record<Lang, string>;
  rows: Array<{
    key: Record<Lang, string>;
    value: string;
    tone?: 'cyan' | 'emerald' | 'amber' | 'default';
  }>;
  pipeTargets: string[];
}

export const GITHUB_ORG_URL = 'https://github.com/getsasanqua';
export const GITHUB_RELEASES_URL = 'https://github.com/getsasanqua/sasanqua/releases';

export const TOOLS: ToolItem[] = [
  {
    id: 'uuid',
    name: 'UUID / ULID / NanoID',
    category: 'generators',
    categoryLabel: { en: 'Generators & Crypto', vi: 'Sinh mã & Mật mã' },
    description: {
      en: 'Bulk generate IDs and decode embedded timestamps from UUIDv7 or ULID.',
      vi: 'Sinh hàng loạt ID và giải mã mốc thời gian nhúng trong UUIDv7 hoặc ULID.',
    },
    tier: 'inline',
    engine: 'ts',
    shortcut: '⌘1',
  },
  {
    id: 'hash',
    name: 'Hash & HMAC',
    category: 'generators',
    categoryLabel: { en: 'Generators & Crypto', vi: 'Sinh mã & Mật mã' },
    description: {
      en: 'MD5, SHA-1/256/512, HMAC, and drag-and-drop Rust streaming file checksums.',
      vi: 'Tính MD5, SHA-1/256/512, HMAC và checksum file dung lượng lớn bằng Rust stream.',
    },
    tier: 'expanded',
    engine: 'rust',
    shortcut: '⌘2',
  },
  {
    id: 'password',
    name: 'Password & Secret',
    category: 'generators',
    categoryLabel: { en: 'Generators & Crypto', vi: 'Sinh mã & Mật mã' },
    description: {
      en: 'OS CSPRNG generator with live entropy readout and saved character presets.',
      vi: 'Sinh mật khẩu bằng OS CSPRNG từ Rust kèm thanh đo entropy và preset lưu sẵn.',
    },
    tier: 'inline',
    engine: 'rust',
    shortcut: '⌘3',
  },
  {
    id: 'qr',
    name: 'QR Code Generator',
    category: 'generators',
    categoryLabel: { en: 'Generators & Crypto', vi: 'Sinh mã & Mật mã' },
    description: {
      en: 'Configurable error-correction levels with instant PNG and SVG export.',
      vi: 'Tùy chỉnh mức sửa lỗi ECC, xem trực tiếp và xuất nhanh định dạng PNG hoặc SVG.',
    },
    tier: 'inline',
    engine: 'ts',
    shortcut: '⌘4',
  },
  {
    id: 'regex',
    name: 'Regex Tester',
    category: 'text',
    categoryLabel: { en: 'Text, Regex & Time', vi: 'Văn bản, Regex & Thời gian' },
    description: {
      en: 'Live match and named capture-group highlights, replace mode, and cheatsheet.',
      vi: 'Tô sáng kết quả khớp và nhóm capture theo thời gian thực, chế độ thay thế và bảng tra.',
    },
    tier: 'expanded',
    engine: 'ts',
    shortcut: '⌘5',
  },
  {
    id: 'diff',
    name: 'Text Diff',
    category: 'text',
    categoryLabel: { en: 'Text, Regex & Time', vi: 'Văn bản, Regex & Thời gian' },
    description: {
      en: 'Side-by-side and inline comparison powered by CodeMirror 6 Merge.',
      vi: 'So sánh song song hoặc gộp dòng sắc nét trên lõi CodeMirror 6 Merge siêu nhẹ.',
    },
    tier: 'expanded',
    engine: 'ts',
    shortcut: '⌘6',
  },
  {
    id: 'timestamp',
    name: 'Unix Timestamp',
    category: 'text',
    categoryLabel: { en: 'Text, Regex & Time', vi: 'Văn bản, Regex & Thời gian' },
    description: {
      en: 'Convert seconds, ms, ns, ISO-8601, relative offsets, and multiple timezones.',
      vi: 'Chuyển đổi giây, ms, ns, chuẩn ISO-8601, thời gian tương đối và nhiều múi giờ.',
    },
    tier: 'inline',
    engine: 'ts',
    shortcut: '⌘7',
  },
  {
    id: 'cron',
    name: 'Cron Parser',
    category: 'text',
    categoryLabel: { en: 'Text, Regex & Time', vi: 'Văn bản, Regex & Thời gian' },
    description: {
      en: 'Human-readable schedule breakdown plus the next N upcoming execution times.',
      vi: 'Diễn giải biểu thức cron dễ hiểu kèm danh sách N lần chạy kế tiếp.',
    },
    tier: 'inline',
    engine: 'ts',
    shortcut: '⌘8',
  },
];

export const CLIPBOARD_SAMPLES: ClipboardSample[] = [
  {
    id: 'uuidv7',
    label: 'UUIDv7',
    token: '01936b8e-7a1c-7d20-9b4a-5e3f1a2c8d04',
    matchedToolId: 'uuid',
    matchedToolName: 'UUID / ULID / NanoID',
    confidence: 99,
    summary: {
      en: 'Detected RFC 9562 UUIDv7 with embedded millisecond timestamp',
      vi: 'Nhận diện UUIDv7 chuẩn RFC 9562 kèm mốc thời gian mili-giây nhúng sẵn',
    },
    rows: [
      { key: { en: 'Version', vi: 'Phiên bản' }, value: 'UUIDv7 (Time-ordered)', tone: 'cyan' },
      { key: { en: 'Embedded UTC', vi: 'Mốc UTC' }, value: '2024-11-26 23:14:02.332 UTC', tone: 'default' },
      { key: { en: 'Unix Epoch (ms)', vi: 'Unix Epoch (ms)' }, value: '1732662842332', tone: 'default' },
      { key: { en: 'Variant', vi: 'Biến thể' }, value: 'RFC 4122 / DCE 1.1', tone: 'emerald' },
    ],
    pipeTargets: ['Unix Timestamp', 'Hash & HMAC', 'QR Code'],
  },
  {
    id: 'timestamp',
    label: 'Unix Epoch',
    token: '1764201600',
    matchedToolId: 'timestamp',
    matchedToolName: 'Unix Timestamp',
    confidence: 98,
    summary: {
      en: 'Detected 10-digit Unix timestamp (seconds precision)',
      vi: 'Nhận diện Unix timestamp 10 chữ số (độ chính xác theo giây)',
    },
    rows: [
      { key: { en: 'ISO-8601 (UTC)', vi: 'ISO-8601 (UTC)' }, value: '2025-11-27T00:00:00.000Z', tone: 'cyan' },
      { key: { en: 'Asia / Ho Chi Minh', vi: 'Asia / Ho Chi Minh' }, value: '2025-11-27 07:00:00 ICT (UTC+7)', tone: 'default' },
      { key: { en: 'America / New York', vi: 'America / New York' }, value: '2025-11-26 19:00:00 EST (UTC-5)', tone: 'default' },
      { key: { en: 'Precision', vi: 'Độ chính xác' }, value: 'Seconds (10 digits)', tone: 'emerald' },
    ],
    pipeTargets: ['UUID / ULID', 'Hash & HMAC', 'Text Diff'],
  },
  {
    id: 'cron',
    label: 'Cron',
    token: '*/15 9-18 * * 1-5',
    matchedToolId: 'cron',
    matchedToolName: 'Cron Parser',
    confidence: 97,
    summary: {
      en: 'Every 15 minutes, between 09:00 and 18:59, Monday through Friday',
      vi: 'Mỗi 15 phút, từ 09:00 đến 18:59, từ Thứ Hai đến Thứ Sáu',
    },
    rows: [
      { key: { en: 'Next run #1', vi: 'Lần chạy #1' }, value: '2026-11-27 09:00:00 (Local)', tone: 'cyan' },
      { key: { en: 'Next run #2', vi: 'Lần chạy #2' }, value: '2026-11-27 09:15:00 (Local)', tone: 'default' },
      { key: { en: 'Next run #3', vi: 'Lần chạy #3' }, value: '2026-11-27 09:30:00 (Local)', tone: 'default' },
      { key: { en: 'Active window', vi: 'Khung giờ chạy' }, value: '40 runs / weekday', tone: 'amber' },
    ],
    pipeTargets: ['Unix Timestamp', 'Text Diff', 'QR Code'],
  },
  {
    id: 'sha256',
    label: 'SHA-256',
    token: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    matchedToolId: 'hash',
    matchedToolName: 'Hash & HMAC',
    confidence: 96,
    summary: {
      en: 'Detected 64-character hex digest (SHA-256) ready for checksum verification',
      vi: 'Nhận diện chuỗi băm hex 64 ký tự (SHA-256) sẵn sàng đối chiếu checksum',
    },
    rows: [
      { key: { en: 'Algorithm', vi: 'Thuật toán' }, value: 'SHA-256 (256-bit digest)', tone: 'cyan' },
      { key: { en: 'Length', vi: 'Độ dài' }, value: '64 hexadecimal characters', tone: 'default' },
      { key: { en: 'Rust Engine', vi: 'Lõi Rust' }, value: 'Streaming file verifier ready', tone: 'emerald' },
      { key: { en: 'Known empty hash', vi: 'Chuỗi rỗng chuẩn' }, value: 'VERIFIED MATCH (0 bytes)', tone: 'emerald' },
    ],
    pipeTargets: ['Text Diff', 'QR Code', 'Password & Secret'],
  },
  {
    id: 'regex',
    label: 'Regex',
    token: '/^(?<env>prod|stg)-(?<id>\\d{4})$/',
    matchedToolId: 'regex',
    matchedToolName: 'Regex Tester',
    confidence: 95,
    summary: {
      en: 'Detected regular expression with 2 named capture groups',
      vi: 'Nhận diện biểu thức chính quy có 2 nhóm capture đặt tên',
    },
    rows: [
      { key: { en: 'Sample match', vi: 'Mẫu khớp' }, value: 'prod-4092', tone: 'cyan' },
      { key: { en: 'Group <env>', vi: 'Nhóm <env>' }, value: '"prod"', tone: 'amber' },
      { key: { en: 'Group <id>', vi: 'Nhóm <id>' }, value: '"4092"', tone: 'amber' },
      { key: { en: 'Workspace tier', vi: 'Chế độ mở' }, value: 'Auto-expands to split pane', tone: 'default' },
    ],
    pipeTargets: ['Text Diff', 'Hash & HMAC', 'QR Code'],
  },
];

export const COPY = {
  en: {
    nav: {
      features: 'How it works',
      tools: 'Tools',
      privacy: 'Privacy',
      roadmap: 'Roadmap',
      download: 'Download',
    },
    hero: {
      title: 'Offline developer utilities, summoned in one keystroke.',
      subtitle:
        'Sasanqua is a native Tauri v2 workbench for macOS, Windows, and Linux. It reads your clipboard only when you ask, opens inline like Spotlight, and wipes active inputs from RAM on quit.',
      primaryCta: 'Download for macOS (.dmg)',
      secondaryCta: 'View on GitHub',
      metaVersion: 'v0.1.0 · macOS',
      metaPlatforms: 'Windows & Linux: Coming soon',
      metaRam: 'RAM ONLY',
    },
    preview: {
      tryLabel: 'Try Smart Clipboard Detection:',
      simulateBtn: 'Simulate ⌘⇧V',
      modeSpotlight: 'Spotlight (680px)',
      modeCatalog: 'Expanded Catalog',
      searchPlaceholder: 'Search 8 offline tools or press ⌘⇧V to smart-open...',
      clipboardHit: 'CLIPBOARD HIT',
      confidence: 'match',
      favorites: 'Quick Launch',
      sendTo: 'Send output to',
      pipedPrefix: 'Piped to',
      expandHint: 'Expand to All Tools',
      collapseHint: 'Back to Spotlight',
      allToolsTitle: 'All Tools',
      noMatch: 'No matching tools for',
    },
    workflow: {
      heading: 'Built to disappear into your coding flow',
      lead: 'Browser utility sites mean tab clutter, ads, and pasting internal tokens into unknown pages. Sasanqua stays out of the way until a single hotkey brings the exact tool you need.',
      hotkeyTitle: 'On-demand Smart Clipboard Detection',
      hotkeyBody:
        'Sasanqua never runs a background clipboard watcher. Your clipboard is read strictly at the moment you press a global hotkey—avoiding conflicts with password managers while still routing UUIDs, timestamps, cron expressions, hashes, and regexes straight into the right tool.',
      hotkey1Desc: 'Open Spotlight ranked by clipboard pattern matches',
      hotkey2Desc: 'Jump straight into the highest-confidence tool pre-filled',
      shellTitle: 'Two-Tier Spotlight-to-Workspace Shell',
      shellBody:
        'Lightweight tasks resolve inline inside a centered 680px Spotlight frame so you copy the answer and return to your IDE in seconds. Wide tasks—Text Diff, Regex Tester, and Rust streaming Hash & HMAC—expand cleanly into a multi-tab matte workbench built to stay legible even tiled at 900px.',
      tier1Label: 'Tier 1 · 680px Inline',
      tier1Tools: 'Timestamp, UUID/ULID, Password, Cron, QR Code',
      tier2Label: 'Tier 2 · 88% Expanded',
      tier2Tools: 'Hash & HMAC, Regex Tester, CodeMirror 6 Text Diff',
    },
    toolsSection: {
      heading: 'Eight focused tools for Phase 1',
      lead: 'Depth over sprawl. Every Phase 1 utility is edge-case hardened, keyboard navigable, and wired into Sasanqua’s modular registry so you can pipe live output from one tool to the next.',
      filterAll: 'All Tools',
      filterGen: 'Generators & Crypto',
      filterText: 'Text, Regex & Time',
      tierInline: 'INLINE · 680px',
      tierExpanded: 'EXPANDED',
      engineRust: 'RUST ENGINE',
      engineTs: 'INSTANT TS',
    },
    privacy: {
      heading: 'Privacy by architecture, speed by Rust',
      lead: 'No accounts, no analytics, and no disk caches of your sensitive snippets. Sasanqua splits work between native Rust and lightweight TypeScript so startup and large-file hashing stay instant.',
      rows: [
        {
          label: 'Active Input Storage',
          badge: 'RAM ONLY',
          badgeTone: 'emerald' as const,
          title: 'Ephemeral memory, cleared on quit',
          body: 'Only settings, favorites, hotkeys, and saved presets touch local disk. Every token, hash, diff, or secret you paste lives strictly in RAM—kept when hidden to system tray and wiped cleanly when you quit.',
        },
        {
          label: 'Clipboard Access',
          badge: 'ZERO POLLING',
          badgeTone: 'cyan' as const,
          title: 'Read strictly on explicit hotkey press',
          body: 'No background daemon silently scanning what you copy. Safe alongside 1Password, Bitwarden, and macOS Keychain.',
        },
        {
          label: 'Hybrid Tauri v2 Core',
          badge: 'RUST + CM6',
          badgeTone: 'default' as const,
          title: 'Native cryptography & streaming file I/O',
          body: 'Rust powers OS CSPRNG password generation, Smart Detect, global hotkeys, and chunked streaming checksums for multi-gigabyte files. CodeMirror 6 Merge handles diffs without Electron’s memory footprint.',
        },
        {
          label: 'Network Footprint',
          badge: '100% OFFLINE',
          badgeTone: 'emerald' as const,
          title: 'Zero telemetry, self-hosted typography',
          body: 'Works on an air-gapped machine from first launch. Fonts (Public Sans and JetBrains Mono) and assets are bundled locally with zero external calls.',
        },
      ],
    },
    roadmap: {
      heading: 'What ships today, and what comes next',
      lead: 'Sasanqua is developed in focused phases. Phase 1 is complete for macOS local builds; Phase 2 expands the catalog and cross-platform CI packaging.',
      phase1Title: 'Phase 1 · Available in v0.1',
      phase1Items: [
        '8 core tools across Generators/Crypto and Text/Regex/Time',
        'Two-Tier Spotlight Shell (680px inline + Expanded Catalog & Tabs)',
        'On-demand Smart Clipboard Detection via ⌘K and ⌘⇧V',
        'Cross-tool "Send output to..." piping in ephemeral RAM',
        'Dark (Matte Obsidian) & Light (Crisp Daylight) themes',
        'macOS DMG release (Apple Silicon & Intel)',
      ],
      phase2Title: 'Phase 2 · Planned Roadmap',
      phase2Items: [
        'Data Formatters & Converters: JSON, YAML, TOML, XML, CSV, SQL',
        'Encoders & Auth: Base64 (text/image), URL, HTML Entities, JWT Debugger',
        'Windows installer builds (NSIS / MSI) via GitHub Actions matrix',
        'Linux packages (AppImage / .deb) via GitHub Actions matrix',
      ],
    },
    cta: {
      heading: 'Keep your tokens off random websites.',
      subtitle:
        'Download Sasanqua for macOS or inspect the Tauri v2 + Rust source code on GitHub.',
      primaryCta: 'Download for macOS (.dmg)',
      secondaryCta: 'Explore on GitHub',
      platformMac: 'macOS · Available (.dmg)',
      platformWin: 'Windows · Coming soon',
      platformLinux: 'Linux · Coming soon',
    },
    footer: {
      tagline: 'Matte obsidian developer workbench. Offline-only, zero telemetry.',
      stack: 'Tauri v2 · Rust · React · CodeMirror 6',
    },
  },
  vi: {
    nav: {
      features: 'Cơ chế',
      tools: 'Công cụ',
      privacy: 'Bảo mật',
      roadmap: 'Lộ trình',
      download: 'Tải về',
    },
    hero: {
      title: 'Bộ công cụ lập trình offline, gọi lên bằng một phím tắt.',
      subtitle:
        'Sasanqua là ứng dụng desktop Tauri v2 cho macOS, Windows và Linux. Chỉ đọc clipboard khi bạn chủ động bấm phím tắt, xử lý gọn ngay trong khung Spotlight và tự xóa dữ liệu trong RAM khi thoát.',
      primaryCta: 'Tải cho macOS (.dmg)',
      secondaryCta: 'Xem trên GitHub',
      metaVersion: 'v0.1.0 · macOS',
      metaPlatforms: 'Windows & Linux: Sắp ra mắt',
      metaRam: 'CHỈ LƯU RAM',
    },
    preview: {
      tryLabel: 'Thử Smart Clipboard Detection:',
      simulateBtn: 'Mô phỏng ⌘⇧V',
      modeSpotlight: 'Spotlight (680px)',
      modeCatalog: 'Lưới công cụ',
      searchPlaceholder: 'Tìm trong 8 công cụ offline hoặc bấm ⌘⇧V để mở nhanh...',
      clipboardHit: 'KHỚP CLIPBOARD',
      confidence: 'độ khớp',
      favorites: 'Mở nhanh',
      sendTo: 'Gửi kết quả sang',
      pipedPrefix: 'Đã chuyển sang',
      expandHint: 'Mở rộng toàn bộ công cụ',
      collapseHint: 'Thu gọn về Spotlight',
      allToolsTitle: 'Tất cả công cụ',
      noMatch: 'Không tìm thấy công cụ cho',
    },
    workflow: {
      heading: 'Thiết kế để hòa vào nhịp code của bạn',
      lead: 'Dùng các trang web tiện ích nghĩa là mở hàng tá tab, dính quảng cáo và dán dữ liệu nội bộ lên máy chủ lạ. Sasanqua ẩn gọn trong khay hệ thống cho tới khi một phím tắt gọi đúng công cụ bạn cần.',
      hotkeyTitle: 'Smart Clipboard Detection theo yêu cầu',
      hotkeyBody:
        'Sasanqua không bao giờ chạy ngầm quét clipboard. Ứng dụng chỉ đọc clipboard đúng thời điểm bạn bấm phím tắt toàn cục—an toàn tuyệt đối với trình quản lý mật khẩu, nhưng vẫn nhận diện tức thì UUID, timestamp, cron, mã băm hay regex để mở sẵn đúng công cụ.',
      hotkey1Desc: 'Mở Command Palette xếp hạng công cụ theo mẫu clipboard',
      hotkey2Desc: 'Nhảy thẳng vào công cụ khớp nhất và điền sẵn dữ liệu',
      shellTitle: 'Cửa sổ hai tầng Spotlight → Workspace',
      shellBody:
        'Các tác vụ nhanh được xử lý ngay trong khung Spotlight 680px giữa màn hình để bạn copy kết quả và quay lại IDE trong vài giây. Các công cụ cần chiều ngang như Text Diff, Regex Tester hay Hash file lớn tự động bung ra cửa sổ đa tab gọn gàng, vẫn đọc thoải mái khi chia đôi màn hình ở 900px.',
      tier1Label: 'Tầng 1 · Spotlight 680px',
      tier1Tools: 'Timestamp, UUID/ULID, Password, Cron, QR Code',
      tier2Label: 'Tầng 2 · Mở rộng 88%',
      tier2Tools: 'Hash & HMAC, Regex Tester, CodeMirror 6 Text Diff',
    },
    toolsSection: {
      heading: 'Tám công cụ cốt lõi ở Giai đoạn 1',
      lead: 'Ưu tiên chiều sâu thay vì dàn trải. Mọi công cụ đều được trau chuốt xử lý trường hợp biên, điều khiển 100% bằng bàn phím và nối trực tiếp đầu ra sang công cụ khác qua bộ chuyển tiếp trong RAM.',
      filterAll: 'Tất cả',
      filterGen: 'Sinh mã & Mật mã',
      filterText: 'Văn bản, Regex & Thời gian',
      tierInline: 'GỌN · 680px',
      tierExpanded: 'MỞ RỘNG',
      engineRust: 'LÕI RUST',
      engineTs: 'TS TỨC THÌ',
    },
    privacy: {
      heading: 'Bảo mật từ kiến trúc, tốc độ nhờ Rust',
      lead: 'Không tài khoản, không theo dõi, không ghi lén dữ liệu nhạy cảm xuống ổ đĩa. Sasanqua tách bạch tác vụ giữa lõi Rust native và TypeScript siêu nhẹ để khởi động và băm file lớn luôn mượt mà.',
      rows: [
        {
          label: 'Lưu trữ dữ liệu nhập',
          badge: 'RAM ONLY',
          badgeTone: 'emerald' as const,
          title: 'Bộ nhớ tạm trong RAM, xóa sạch khi thoát',
          body: 'Chỉ cài đặt, danh sách yêu thích, phím tắt và preset được lưu xuống đĩa. Toàn bộ token, chuỗi băm, diff hay mật khẩu bạn dán chỉ nằm trong RAM—giữ lại khi ẩn xuống tray và xóa trắng khi Quit.',
        },
        {
          label: 'Quyền đọc Clipboard',
          badge: 'KHÔNG CHẠY NGẦM',
          badgeTone: 'cyan' as const,
          title: 'Chỉ đọc đúng lúc bạn bấm phím tắt',
          body: 'Không có tiến trình nền theo dõi thao tác copy. Hoàn toàn thân thiện khi dùng song song với 1Password, Bitwarden hay macOS Keychain.',
        },
        {
          label: 'Kiến trúc lai Tauri v2',
          badge: 'RUST + CM6',
          badgeTone: 'default' as const,
          title: 'Mật mã native & đọc stream file dung lượng lớn',
          body: 'Rust đảm nhiệm sinh mật khẩu CSPRNG từ hệ điều hành, Smart Detect, phím tắt toàn cục và tính checksum theo luồng cho file hàng GB. CodeMirror 6 Merge xử lý diff sắc nét mà không ngốn RAM như Electron.',
        },
        {
          label: 'Kết nối mạng',
          badge: '100% OFFLINE',
          badgeTone: 'emerald' as const,
          title: 'Không telemetry, tự đóng gói toàn bộ font',
          body: 'Hoạt động bình thường ngay cả trên máy tách mạng từ lần mở đầu tiên. Bộ font Public Sans và JetBrains Mono được đóng gói nội bộ, không gọi tài nguyên ngoài.',
        },
      ],
    },
    roadmap: {
      heading: 'Đã hoàn thiện hôm nay & lộ trình tiếp theo',
      lead: 'Sasanqua được xây dựng theo từng giai đoạn rõ ràng. Giai đoạn 1 tập trung hoàn thiện bản macOS; Giai đoạn 2 mở rộng nhóm công cụ dữ liệu và đóng gói tự động đa nền tảng.',
      phase1Title: 'Giai đoạn 1 · Có sẵn ở v0.1',
      phase1Items: [
        '8 công cụ cốt lõi thuộc 2 nhóm Sinh mã/Mật mã và Văn bản/Regex/Thời gian',
        'Cửa sổ hai tầng Spotlight 680px chuyển mượt sang Lưới công cụ & Đa tab',
        'Smart Clipboard Detection theo yêu cầu qua phím tắt ⌘K và ⌘⇧V',
        'Chuyển tiếp đầu ra giữa các công cụ ("Send output to...") trong RAM',
        'Hai chế độ giao diện Tối (Matte Obsidian) & Sáng (Crisp Daylight)',
        'Bản cài đặt macOS DMG (Apple Silicon & Intel)',
      ],
      phase2Title: 'Giai đoạn 2 · Kế hoạch tiếp theo',
      phase2Items: [
        'Định dạng & chuyển đổi dữ liệu: JSON, YAML, TOML, XML, CSV, SQL',
        'Mã hóa & xác thực: Base64 (text/ảnh), URL, HTML Entities, JWT Debugger',
        'Bản cài đặt Windows (NSIS / MSI) qua GitHub Actions build matrix',
        'Bản cài đặt Linux (AppImage / .deb) qua GitHub Actions build matrix',
      ],
    },
    cta: {
      heading: 'Đừng dán token nội bộ lên các trang web lạ nữa.',
      subtitle:
        'Tải bản Sasanqua cho macOS hoặc xem trực tiếp mã nguồn Tauri v2 + Rust trên GitHub.',
      primaryCta: 'Tải cho macOS (.dmg)',
      secondaryCta: 'Khám phá trên GitHub',
      platformMac: 'macOS · Đã có (.dmg)',
      platformWin: 'Windows · Sắp ra mắt',
      platformLinux: 'Linux · Sắp ra mắt',
    },
    footer: {
      tagline: 'Bàn làm việc tiện ích cho lập trình viên. Hoàn toàn offline, không telemetry.',
      stack: 'Tauri v2 · Rust · React · CodeMirror 6',
    },
  },
} as const;

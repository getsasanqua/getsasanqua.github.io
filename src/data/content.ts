import type { ShortcutToken } from '../components/ShortcutKeys';

export type Lang = 'en' | 'vi';

export type ToolCategory = 'encoding' | 'generators' | 'text' | 'time';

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
    id: 'hash',
    name: 'Hash & HMAC',
    category: 'encoding',
    categoryLabel: { en: 'Encoding & Hashing', vi: 'Mã hóa & Băm' },
    description: {
      en: 'Compute MD5, SHA-1/256/512, HMAC digests and verify large file checksums.',
      vi: 'Tính MD5, SHA-1/256/512, HMAC và kiểm tra checksum cho file dung lượng lớn.',
    },
    shortcut: ['cmd', '2'],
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
    shortcut: ['cmd', '1'],
  },
  {
    id: 'password',
    name: 'Password & Secret',
    category: 'generators',
    categoryLabel: { en: 'Generators', vi: 'Sinh mã' },
    description: {
      en: 'Generate strong passwords and secrets with live entropy scoring and presets.',
      vi: 'Sinh mật khẩu và secret bảo mật cao kèm thanh đo entropy và preset lưu sẵn.',
    },
    shortcut: ['cmd', '3'],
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
    shortcut: ['cmd', '4'],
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
    shortcut: ['cmd', '5'],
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
    shortcut: ['cmd', '6'],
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
    shortcut: ['cmd', '7'],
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
    shortcut: ['cmd', '8'],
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
      en: 'Detected 64-character SHA-256 digest ready for checksum verification',
      vi: 'Nhận diện chuỗi băm SHA-256 64 ký tự sẵn sàng đối chiếu checksum',
    },
    rows: [
      { key: { en: 'Algorithm', vi: 'Thuật toán' }, value: 'SHA-256 (256-bit digest)', tone: 'cyan' },
      { key: { en: 'Length', vi: 'Độ dài' }, value: '64 hexadecimal characters', tone: 'default' },
      { key: { en: 'File checksum', vi: 'Kiểm tra file' }, value: 'Drop any file to verify', tone: 'default' },
      { key: { en: 'Empty digest', vi: 'Chuỗi rỗng chuẩn' }, value: 'VERIFIED MATCH (0 bytes)', tone: 'emerald' },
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
      { key: { en: 'Flags', vi: 'Cờ (Flags)' }, value: 'g, m (Global, Multiline)', tone: 'default' },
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
      roadmap: 'Upcoming',
      download: 'Download',
    },
    hero: {
      title: 'Offline developer utilities, summoned in one keystroke.',
      subtitle:
        'A fast, native desktop toolkit for macOS, Windows, and Linux. Reads your clipboard only when you ask, opens like Spotlight, and keeps your data private on your machine.',
      primaryCta: 'Download for macOS (.dmg)',
      secondaryCta: 'View on GitHub',
      metaMac: 'macOS (.dmg)',
      metaPlatforms: 'Windows & Linux: Coming soon',
    },
    preview: {
      tryLabel: 'Try Smart Clipboard:',
      simulateBtn: 'Try',
      modeSpotlight: 'Spotlight',
      modeCatalog: 'All Tools',
      searchPlaceholder: 'Search tools...',
      clipboardHit: 'CLIPBOARD HIT',
      confidence: 'match',
      favorites: 'Quick Launch',
      sendTo: 'Send output to',
      pipedPrefix: 'Sent to',
      expandHint: 'Show All Tools',
      collapseHint: 'Spotlight',
      allToolsTitle: 'All Tools',
      noMatch: 'No matching tools for',
    },
    workflow: {
      heading: 'Built to stay out of your way',
      lead: 'No more juggling browser tabs, dodging ads, or pasting internal tokens into unknown websites. Sasanqua stays quiet until a single shortcut brings up the exact tool you need.',
      hotkeyTitle: 'On-demand Smart Clipboard Detection',
      hotkeyBody:
        'Sasanqua never watches your clipboard in the background. It reads only when you press a hotkey—safe alongside password managers, while routing UUIDs, timestamps, cron expressions, hashes, and regexes straight into the right tool.',
      hotkey1Desc: 'Open Spotlight ranked by clipboard matches',
      hotkey2Desc: 'Jump straight into the matched tool pre-filled',
      shellTitle: 'Spotlight speed, full workspace when needed',
      shellBody:
        'Quick lookups finish right inside a compact Spotlight window so you copy the answer and return to your editor in seconds. When you need room for Text Diff, Regex, or Hash verification, expand smoothly into a multi-tab workspace.',
      tier1Label: 'Compact Spotlight',
      tier1Tools: 'Timestamp, UUID/ULID, Password, Cron, QR Code',
      tier2Label: 'Multi-Tab Workspace',
      tier2Tools: 'Hash & HMAC, Regex Tester, Text Diff',
    },
    toolsSection: {
      heading: 'Built-in developer tools',
      lead: 'Eight focused utilities—keyboard-navigable, offline-ready, and connected so you can send output directly from one tool to another.',
      filterAll: 'All Tools',
      filterGen: 'Generators & Crypto',
      filterText: 'Text, Regex & Time',
    },
    privacy: {
      heading: 'Private and fast by default',
      lead: 'No accounts, no tracking, and no cloud uploads. Your data never leaves your machine.',
      rows: [
        {
          label: 'Private Memory',
          title: 'Nothing sensitive written to disk',
          body: 'Only your settings, favorites, hotkeys, and saved presets are stored locally. Active tool inputs stay strictly in memory and clear automatically when you quit.',
        },
        {
          label: 'On-Demand Clipboard',
          title: 'No background clipboard tracking',
          body: 'Your clipboard is read only at the exact moment you press a shortcut. Safe alongside 1Password, Bitwarden, and macOS Keychain.',
        },
        {
          label: 'Native Performance',
          title: 'Instant launch and smooth large-file hashing',
          body: 'Lightweight desktop footprint with fast startup, responsive side-by-side diffs, and smooth checksum verification even on multi-gigabyte files.',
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
      lead: 'More everyday developer tools and desktop installers are on the way.',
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
          title: 'Windows & Linux Installers',
          detail: 'Native packages for Windows (NSIS / MSI) and Linux (AppImage / .deb).',
        },
      ],
    },
    cta: {
      heading: 'Keep your tokens off random websites.',
      subtitle: 'Download Sasanqua for macOS or explore the project on GitHub.',
      primaryCta: 'Download for macOS (.dmg)',
      secondaryCta: 'View on GitHub',
      platformMac: 'macOS · Available',
      platformWin: 'Windows · Coming soon',
      platformLinux: 'Linux · Coming soon',
    },
  },
  vi: {
    nav: {
      features: 'Cách hoạt động',
      tools: 'Công cụ',
      privacy: 'Bảo mật',
      roadmap: 'Sắp ra mắt',
      download: 'Tải về',
    },
    hero: {
      title: 'Bộ công cụ lập trình offline, gọi lên bằng một phím tắt.',
      subtitle:
        'Ứng dụng desktop gọn nhẹ cho macOS, Windows và Linux. Chỉ đọc clipboard khi bạn bấm phím tắt, mở nhanh như Spotlight và giữ toàn bộ dữ liệu riêng tư ngay trên máy.',
      primaryCta: 'Tải cho macOS (.dmg)',
      secondaryCta: 'Xem trên GitHub',
      metaMac: 'macOS (.dmg)',
      metaPlatforms: 'Windows & Linux: Sắp ra mắt',
    },
    preview: {
      tryLabel: 'Thử nhận diện Clipboard:',
      simulateBtn: 'Thử',
      modeSpotlight: 'Spotlight',
      modeCatalog: 'Tất cả công cụ',
      searchPlaceholder: 'Tìm công cụ...',
      clipboardHit: 'KHỚP CLIPBOARD',
      confidence: 'độ khớp',
      favorites: 'Mở nhanh',
      sendTo: 'Gửi kết quả sang',
      pipedPrefix: 'Đã chuyển sang',
      expandHint: 'Xem tất cả công cụ',
      collapseHint: 'Spotlight',
      allToolsTitle: 'Tất cả công cụ',
      noMatch: 'Không tìm thấy công cụ cho',
    },
    workflow: {
      heading: 'Hòa vào nhịp code của bạn',
      lead: 'Không còn cảnh mở hàng tá tab trình duyệt, tránh quảng cáo hay dán token nội bộ lên trang web lạ. Sasanqua ẩn gọn cho đến khi một phím tắt gọi đúng công cụ bạn cần.',
      hotkeyTitle: 'Nhận diện Clipboard theo yêu cầu',
      hotkeyBody:
        'Sasanqua không bao giờ theo dõi clipboard ngầm. Ứng dụng chỉ đọc đúng lúc bạn bấm phím tắt—an toàn với trình quản lý mật khẩu, đồng thời nhận diện ngay UUID, timestamp, cron, mã băm hay regex để mở sẵn đúng công cụ.',
      hotkey1Desc: 'Mở Spotlight xếp hạng công cụ khớp clipboard',
      hotkey2Desc: 'Nhảy thẳng vào công cụ khớp nhất và điền sẵn dữ liệu',
      shellTitle: 'Gọn như Spotlight, rộng rãi khi cần',
      shellBody:
        'Các thao tác nhanh hoàn tất ngay trong khung Spotlight để bạn copy kết quả và quay lại editor trong vài giây. Khi cần không gian cho Text Diff, Regex hay kiểm tra Hash, mở rộng mượt sang không gian làm việc đa tab.',
      tier1Label: 'Spotlight gọn nhẹ',
      tier1Tools: 'Timestamp, UUID/ULID, Password, Cron, QR Code',
      tier2Label: 'Không gian đa tab',
      tier2Tools: 'Hash & HMAC, Regex Tester, Text Diff',
    },
    toolsSection: {
      heading: 'Các công cụ tích hợp sẵn',
      lead: 'Tám công cụ thiết yếu chạy hoàn toàn offline, điều khiển trọn vẹn bằng bàn phím và nối trực tiếp kết quả giữa các công cụ.',
      filterAll: 'Tất cả',
      filterGen: 'Sinh mã & Mật mã',
      filterText: 'Văn bản, Regex & Thời gian',
    },
    privacy: {
      heading: 'Riêng tư và nhanh ngay từ cốt lõi',
      lead: 'Không tài khoản, không theo dõi, không gửi dữ liệu lên mạng. Mọi thứ chỉ nằm trên máy của bạn.',
      rows: [
        {
          label: 'Bộ nhớ riêng tư',
          title: 'Không ghi dữ liệu nhạy cảm xuống ổ đĩa',
          body: 'Chỉ cài đặt, danh sách yêu thích, phím tắt và preset được lưu trên máy. Dữ liệu bạn dán vào các công cụ chỉ nằm trong bộ nhớ tạm và tự xóa sạch khi thoát.',
        },
        {
          label: 'Clipboard theo yêu cầu',
          title: 'Không chạy ngầm theo dõi clipboard',
          body: 'Chỉ đọc clipboard đúng thời điểm bạn bấm phím tắt. Hoạt động an toàn song song với 1Password, Bitwarden và macOS Keychain.',
        },
        {
          label: 'Hiệu năng native',
          title: 'Khởi động tức thì, băm file lớn mượt mà',
          body: 'Ứng dụng desktop gọn nhẹ, mở lên ngay lập tức, so sánh diff mượt mà và kiểm tra checksum nhanh ngay cả với file nhiều gigabyte.',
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
          title: 'Bộ cài đặt Windows & Linux',
          detail: 'Gói cài đặt chính thức cho Windows (NSIS / MSI) và Linux (AppImage / .deb).',
        },
      ],
    },
    cta: {
      heading: 'Đừng dán token nội bộ lên các trang web lạ nữa.',
      subtitle: 'Tải Sasanqua cho macOS hoặc xem mã nguồn trên GitHub.',
      primaryCta: 'Tải cho macOS (.dmg)',
      secondaryCta: 'Xem trên GitHub',
      platformMac: 'macOS · Đã có',
      platformWin: 'Windows · Sắp ra mắt',
      platformLinux: 'Linux · Sắp ra mắt',
    },
  },
} as const;

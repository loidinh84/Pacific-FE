export const SOCIAL_PRESETS = [
  {
    name: "Facebook",
    labelEn: "Facebook",
    placeholder: "https://facebook.com/trang.chinh.thuc",
    placeholderEn: "https://facebook.com/official.page",
    color: "text-blue-400",
  },
  {
    name: "Instagram",
    labelEn: "Instagram",
    placeholder: "https://instagram.com/trang.chinh.thuc",
    placeholderEn: "https://instagram.com/official.page",
    color: "text-pink-400",
  },
  {
    name: "YouTube",
    labelEn: "YouTube",
    placeholder: "https://youtube.com/@kenh_chinh_thuc",
    placeholderEn: "https://youtube.com/@official_channel",
    color: "text-red-400",
  },
  {
    name: "TikTok",
    labelEn: "TikTok",
    placeholder: "https://tiktok.com/@kenh_chinh_thuc",
    placeholderEn: "https://tiktok.com/@official_channel",
    color: "text-cyan-400",
  },
  {
    name: "X (Twitter)",
    labelEn: "X (Twitter)",
    placeholder: "https://x.com/trang_chinh_thuc",
    placeholderEn: "https://x.com/official_page",
    color: "text-sky-400",
  },
  {
    name: "GitHub",
    labelEn: "GitHub",
    placeholder: "https://github.com/to_chuc",
    placeholderEn: "https://github.com/organization",
    color: "text-purple-400",
  },
  {
    name: "Zalo",
    labelEn: "Zalo",
    placeholder: "https://zalo.me/oa_id",
    placeholderEn: "https://zalo.me/oa_id",
    color: "text-blue-300",
  },
  {
    name: "Khác",
    labelEn: "Other",
    placeholder: "https://...",
    placeholderEn: "https://...",
    color: "text-slate-400",
  },
];

export const AI_SENSITIVITY_OPTIONS = [
  {
    value: "low",
    label: "Nhẹ nhàng - Chỉ gắn cờ khi rõ rệt",
    labelEn: "Low - Flag only clear violations",
  },
  {
    value: "medium",
    label: "Tiêu chuẩn - Khuyên dùng",
    labelEn: "Standard - Recommended",
  },
  {
    value: "high",
    label: "Nghiêm ngặt - Quét chặt chẽ",
    labelEn: "Strict - Aggressive scanning",
  },
];

export const PROFANITY_ACTION_OPTIONS = [
  {
    value: "mask",
    label: "Thay thế bằng ký tự hoa thị (***)",
    labelEn: "Replace with asterisks (***)",
  },
  {
    value: "reject",
    label: "Chặn và yêu cầu chỉnh sửa",
    labelEn: "Block and request edit",
  },
];

export const MAX_REPORTS_OPTIONS = [
  {
    value: 1,
    label: "1 báo cáo - Tạm ẩn ngay",
    labelEn: "1 report - Hide immediately",
  },
  { value: 2, label: "2 báo cáo vi phạm", labelEn: "2 violation reports" },
  {
    value: 3,
    label: "3 báo cáo vi phạm - Khuyên dùng",
    labelEn: "3 violation reports - Recommended",
  },
  { value: 5, label: "5 báo cáo vi phạm", labelEn: "5 violation reports" },
  { value: 10, label: "10 báo cáo vi phạm", labelEn: "10 violation reports" },
];

export const COOLDOWN_OPTIONS = [
  {
    value: 0,
    label: "Không giới hạn thời gian chờ",
    labelEn: "No cooldown limit",
  },
  {
    value: 15,
    label: "15 giây - Khuyên dùng",
    labelEn: "15 seconds - Recommended",
  },
  {
    value: 30,
    label: "30 giây chống spam",
    labelEn: "30 seconds - Anti-spam",
  },
  {
    value: 60,
    label: "60 giây - Chống spam cao",
    labelEn: "60 seconds - Strict anti-spam",
  },
];

export const MIN_PASSWORD_OPTIONS = [
  {
    value: 0,
    label: "Không giới hạn độ dài tối thiểu",
    labelEn: "No minimum length limit",
  },
  {
    value: 6,
    label: "6 ký tự - Tối thiểu cơ bản",
    labelEn: "6 characters - Basic minimum",
  },
  {
    value: 8,
    label: "8 ký tự - Khuyên dùng",
    labelEn: "8 characters - Recommended",
  },
  {
    value: 10,
    label: "10 ký tự - An toàn nâng cao",
    labelEn: "10 characters - Enhanced security",
  },
  {
    value: 12,
    label: "12 ký tự - Tiêu chuẩn cao",
    labelEn: "12 characters - High standard",
  },
];

export const MAX_LOGIN_ATTEMPTS_OPTIONS = [
  {
    value: 0,
    label: "Không giới hạn số lần",
    labelEn: "Unlimited attempts",
  },
  {
    value: 3,
    label: "3 lần nhập sai liên tiếp",
    labelEn: "3 consecutive failed attempts",
  },
  {
    value: 5,
    label: "5 lần nhập sai - Khuyên dùng",
    labelEn: "5 failed attempts - Recommended",
  },
  {
    value: 10,
    label: "10 lần nhập sai liên tiếp",
    labelEn: "10 consecutive failed attempts",
  },
];

export const SYNC_FREQUENCY_OPTIONS = [
  {
    value: "daily",
    label: "Hàng ngày (Vào 00:00 UTC) - Khuyên dùng",
    labelEn: "Daily (at 00:00 UTC) - Recommended",
  },
  {
    value: "weekly",
    label: "Hàng tuần (Chủ nhật)",
    labelEn: "Weekly (Sundays)",
  },
  {
    value: "manual",
    label: "Thủ công (Chỉ đồng bộ khi có yêu cầu)",
    labelEn: "Manual (Sync on demand only)",
  },
];

export const CACHE_TTL_OPTIONS = [
  {
    value: 6,
    label: "6 giờ - Luôn làm mới dữ liệu",
    labelEn: "6 hours - Always fresh data",
  },
  { value: 12, label: "12 giờ", labelEn: "12 hours" },
  {
    value: 24,
    label: "24 giờ (1 ngày) - Khuyên dùng",
    labelEn: "24 hours (1 day) - Recommended",
  },
  {
    value: 48,
    label: "48 giờ (2 ngày) - Tiết kiệm băng thông",
    labelEn: "48 hours (2 days) - Save bandwidth",
  },
];

export const TIMEOUT_OPTIONS = [
  {
    value: 3,
    label: "3 giây - Phản hồi nhanh",
    labelEn: "3 seconds - Fast response",
  },
  {
    value: 5,
    label: "5 giây - Tiêu chuẩn khuyên dùng",
    labelEn: "5 seconds - Recommended standard",
  },
  {
    value: 10,
    label: "10 giây - Mạng chậm hoặc tải dữ liệu lớn",
    labelEn: "10 seconds - Slow network or large payloads",
  },
];

export const TWO_FACTOR_METHOD_OPTIONS = [
  {
    value: "authenticator",
    label: "Ứng dụng xác thực (Google Authenticator / Authy) - Khuyên dùng",
    labelEn: "Authenticator App (Google Authenticator / Authy) - Recommended",
  },
  {
    value: "email",
    label: "Mã OTP bảo mật gửi qua Email quản trị",
    labelEn: "Security OTP sent to Admin Email",
  },
];

export const SESSION_TIMEOUT_OPTIONS = [
  {
    value: 15,
    label: "15 phút - Tối đa an toàn",
    labelEn: "15 minutes - Maximum security",
  },
  { value: 30, label: "30 phút", labelEn: "30 minutes" },
  {
    value: 60,
    label: "60 phút (1 giờ) - Khuyên dùng",
    labelEn: "60 minutes (1 hour) - Recommended",
  },
  {
    value: 120,
    label: "120 phút (2 giờ)",
    labelEn: "120 minutes (2 hours)",
  },
  {
    value: 1440,
    label: "24 giờ (1 ngày)",
    labelEn: "24 hours (1 day)",
  },
];

export const ADMIN_PASSWORD_EXPIRY_OPTIONS = [
  { value: 0, label: "Không bao giờ hết hạn", labelEn: "Never expires" },
  { value: 30, label: "30 ngày", labelEn: "30 days" },
  { value: 60, label: "60 ngày", labelEn: "60 days" },
  {
    value: 90,
    label: "90 ngày - Khuyên dùng",
    labelEn: "90 days - Recommended",
  },
  {
    value: 180,
    label: "180 ngày (6 tháng)",
    labelEn: "180 days (6 months)",
  },
];

export const API_PROVIDER_DESC_EN = {
  gbif: "Global Biodiversity Information Facility",
  inaturalist:
    "Community observations & media database by the California Academy of Sciences",
  worms: "World Register of Marine Species",
  obis: "Ocean Biodiversity Information System",
  wikipedia: "Wikipedia Open Encyclopedia",
  fishbase: "Biological traits, dimensions, and depth records for fish species",
  eol: "Encyclopedia of Life Global Database",
  noaa: "U.S. National Centers for Environmental Information (NOAA NCEI Search API v1)",
  wikidata:
    "Wikimedia structured knowledge base (Weight, Lifespan, WoRMS & GBIF IDs)",
  iucn_gbif:
    "Official IUCN Red List conservation status synced via GBIF Species API",
};

export const localizeOptions = (options, isEn) =>
  options.map((opt) => ({
    ...opt,
    label: isEn ? opt.labelEn || opt.label : opt.label,
  }));

export const VALID_TABS = [
  "general",
  "display",
  "content",
  "users",
  "api",
  "security",
];

export const DEFAULT_FORM_DATA = {
  general: {
    websiteName: "Cổng thông tin sinh vật biển",
    seoDescription:
      "Cổng thông tin & tra cứu sinh vật biển chuẩn khoa học",
    contactEmail: "admin@domain.org",
    logoUrl: "",
    socialLinks: [
      {
        id: "1",
        platform: "Facebook",
        url: "https://facebook.com",
      },
      {
        id: "2",
        platform: "Instagram",
        url: "https://instagram.com",
      },
      {
        id: "3",
        platform: "YouTube",
        url: "https://youtube.com",
      },
    ],
  },
  display: {
    defaultLanguage: "vi",
    enableAudioAutoPlay: false,
    enable3DViewer: true,
    enableOceanEffects: true,
  },
  content: {
    autoModeration: true,
    aiSensitivity: "medium",
    filterProfanity: true,
    profanityAction: "mask",
    customBannedWords: ["scam", "lừa đảo", "chửi bậy", "xúc phạm", "hack"],
    maxReportsToHide: 3,
    allowGuestComment: false,
    requireApprovalFirst: false,
    commentCooldownSeconds: 15,
    notifyAdminOnFlag: true,
  },
  users: {
    allowRegistration: true,
    requireEmailVerification: false,
    defaultUserRole: "user",
    requireApprovalForNewUsers: false,
    minPasswordLength: 8,
    requireSpecialChar: true,
    allowSocialLogin: true,
    maxLoginAttempts: 5,
  },
  api: {
    syncFrequency: "daily",
    autoEnrichNewSpecies: true,
    cacheTtlHours: 24,
    enableTaxonomyFallback: true,
    timeoutSeconds: 5,
  },
  security: {
    require2FA: true,
    twoFactorMethod: "authenticator",
    sessionTimeoutMinutes: 60,
    singleSessionPerUser: false,
    logSensitiveActions: true,
    blockTorAndProxies: false,
    adminPasswordExpiryDays: 90,
  },
};

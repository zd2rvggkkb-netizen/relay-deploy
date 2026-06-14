// Mock data for the demo. Replace with real new-api API calls in production.

export const currentUser = {
  id: "u_001",
  name: "演示用户",
  email: "demo@relay.ai",
  role: "admin" as "admin" | "user",
  credits: 1_280_500,
  tier: "Pro",
};

export const overviewStats = {
  totalCalls: 184_320,
  totalTokens: 28_450_000,
  totalCost: 142_350,
  activeKeys: 12,
  successRate: 99.42,
};

export const usageTrend = [
  { date: "11-01", calls: 4200, tokens: 980000, cost: 4800 },
  { date: "11-02", calls: 5100, tokens: 1120000, cost: 5600 },
  { date: "11-03", calls: 4800, tokens: 1050000, cost: 5200 },
  { date: "11-04", calls: 6300, tokens: 1380000, cost: 6900 },
  { date: "11-05", calls: 7800, tokens: 1680000, cost: 8400 },
  { date: "11-06", calls: 6900, tokens: 1490000, cost: 7400 },
  { date: "11-07", calls: 8200, tokens: 1820000, cost: 9100 },
  { date: "11-08", calls: 9100, tokens: 2040000, cost: 10200 },
  { date: "11-09", calls: 8700, tokens: 1950000, cost: 9750 },
  { date: "11-10", calls: 10200, tokens: 2280000, cost: 11400 },
  { date: "11-11", calls: 11500, tokens: 2570000, cost: 12850 },
  { date: "11-12", calls: 12800, tokens: 2880000, cost: 14400 },
  { date: "11-13", calls: 14200, tokens: 3180000, cost: 15900 },
  { date: "11-14", calls: 15600, tokens: 3490000, cost: 17450 },
];

export const modelDistribution = [
  { name: "gpt-4o", value: 38, color: "var(--color-chart-1)" },
  { name: "claude-3.5-sonnet", value: 27, color: "var(--color-chart-2)" },
  { name: "gemini-1.5-pro", value: 18, color: "var(--color-chart-3)" },
  { name: "deepseek-v3", value: 11, color: "var(--color-chart-4)" },
  { name: "其他", value: 6, color: "var(--color-chart-5)" },
];

export const tokens = [
  { id: "tk_01", name: "生产环境", key: "sk-rly-prod-7Hk9...x4mZ", status: "active", quota: 500000, used: 184320, created: "2025-10-12", expires: "永不过期" },
  { id: "tk_02", name: "开发测试", key: "sk-rly-dev-2Df8...j9pN", status: "active", quota: 100000, used: 42180, created: "2025-10-20", expires: "2026-01-20" },
  { id: "tk_03", name: "Cursor IDE", key: "sk-rly-cur-9Mn4...k2qL", status: "active", quota: 200000, used: 156800, created: "2025-11-01", expires: "永不过期" },
  { id: "tk_04", name: "废弃-旧项目", key: "sk-rly-old-3Bv7...p8wQ", status: "disabled", quota: 50000, used: 49980, created: "2025-08-15", expires: "已过期" },
];

export const channels = [
  { id: 1, name: "WorkBuddy-官方", type: "OpenAI", baseUrl: "https://api.workbuddy.com/v1", keys: 8, status: "active", weight: 100, models: 12, calls: 84320, success: 99.8, latency: 820 },
  { id: 2, name: "OpenAI-直连", type: "OpenAI", baseUrl: "https://api.openai.com/v1", keys: 3, status: "active", weight: 80, models: 18, calls: 42100, success: 99.5, latency: 1240 },
  { id: 3, name: "Anthropic-Claude", type: "Anthropic", baseUrl: "https://api.anthropic.com", keys: 2, status: "active", weight: 60, models: 5, calls: 31200, success: 99.9, latency: 1580 },
  { id: 4, name: "Google-Gemini", type: "Gemini", baseUrl: "https://generativelanguage.googleapis.com", keys: 4, status: "active", weight: 50, models: 6, calls: 18900, success: 98.7, latency: 940 },
  { id: 5, name: "DeepSeek-备用", type: "OpenAI", baseUrl: "https://api.deepseek.com/v1", keys: 2, status: "active", weight: 30, models: 3, calls: 7800, success: 99.6, latency: 680 },
  { id: 6, name: "旧 GPT-3.5 池", type: "OpenAI", baseUrl: "https://api.openai.com/v1", keys: 5, status: "disabled", weight: 0, models: 4, calls: 0, success: 0, latency: 0 },
];

export const users = [
  { id: 1, name: "Alex Chen", email: "alex@startup.io", role: "user", credits: 482000, used: 1180000, status: "active", joined: "2025-09-01" },
  { id: 2, name: "Sarah Wang", email: "sarah@agency.cn", role: "user", credits: 1240000, used: 850000, status: "active", joined: "2025-09-12" },
  { id: 3, name: "李响", email: "li@dev.team", role: "user", credits: 38000, used: 2480000, status: "active", joined: "2025-08-22" },
  { id: 4, name: "Mike Johnson", email: "mike@corp.com", role: "user", credits: 0, used: 320000, status: "suspended", joined: "2025-10-04" },
  { id: 5, name: "演示用户", email: "demo@relay.ai", role: "admin", credits: 1280500, used: 1840000, status: "active", joined: "2025-07-15" },
  { id: 6, name: "王琦", email: "wang.qi@indie.dev", role: "user", credits: 92000, used: 480000, status: "active", joined: "2025-10-18" },
  { id: 7, name: "Emma Davis", email: "emma@studio.uk", role: "user", credits: 256000, used: 720000, status: "active", joined: "2025-09-30" },
];

export const redemptionCodes = [
  { id: 1, code: "RELAY-PRO-XXXX-A1B2", value: 500000, status: "available", batch: "11月推广", created: "2025-11-01" },
  { id: 2, code: "RELAY-PRO-XXXX-C3D4", value: 500000, status: "used", batch: "11月推广", redeemedBy: "alex@startup.io", created: "2025-11-01" },
  { id: 3, code: "RELAY-STD-XXXX-E5F6", value: 100000, status: "available", batch: "新用户体验", created: "2025-11-05" },
  { id: 4, code: "RELAY-ENT-XXXX-G7H8", value: 2000000, status: "available", batch: "企业客户", created: "2025-11-10" },
  { id: 5, code: "RELAY-PRO-XXXX-I9J0", value: 500000, status: "used", batch: "11月推广", redeemedBy: "sarah@agency.cn", created: "2025-11-02" },
];

export const callLogs = [
  { id: 1, time: "2025-11-14 14:32:08", user: "alex@startup.io", token: "sk-rly-prod-7Hk9...", model: "gpt-4o", channel: "WorkBuddy-官方", promptTokens: 1240, completionTokens: 580, cost: 91, latency: 1820, status: "success" },
  { id: 2, time: "2025-11-14 14:31:55", user: "sarah@agency.cn", token: "sk-rly-cur-9Mn4...", model: "claude-3.5-sonnet", channel: "Anthropic-Claude", promptTokens: 3200, completionTokens: 1450, cost: 232, latency: 2240, status: "success" },
  { id: 3, time: "2025-11-14 14:31:42", user: "李响", token: "sk-rly-prod-7Hk9...", model: "gpt-4o-mini", channel: "WorkBuddy-官方", promptTokens: 580, completionTokens: 240, cost: 12, latency: 680, status: "success" },
  { id: 4, time: "2025-11-14 14:31:30", user: "alex@startup.io", token: "sk-rly-prod-7Hk9...", model: "gpt-4o", channel: "OpenAI-直连", promptTokens: 2100, completionTokens: 0, cost: 0, latency: 12080, status: "failed" },
  { id: 5, time: "2025-11-14 14:31:18", user: "演示用户", token: "sk-rly-cur-9Mn4...", model: "gemini-1.5-pro", channel: "Google-Gemini", promptTokens: 4800, completionTokens: 1820, cost: 132, latency: 1480, status: "success" },
  { id: 6, time: "2025-11-14 14:31:02", user: "Emma Davis", token: "sk-rly-prod-7Hk9...", model: "claude-3.5-sonnet", channel: "Anthropic-Claude", promptTokens: 1850, completionTokens: 920, cost: 138, latency: 1920, status: "success" },
  { id: 7, time: "2025-11-14 14:30:48", user: "王琦", token: "sk-rly-dev-2Df8...", model: "deepseek-v3", channel: "DeepSeek-备用", promptTokens: 920, completionTokens: 480, cost: 8, latency: 540, status: "success" },
  { id: 8, time: "2025-11-14 14:30:31", user: "sarah@agency.cn", token: "sk-rly-prod-7Hk9...", model: "gpt-4o", channel: "WorkBuddy-官方", promptTokens: 1680, completionTokens: 820, cost: 124, latency: 1640, status: "success" },
];

export const supportedModels = [
  { name: "gpt-4o", channel: "OpenAI 兼容", inputRate: 2.5, outputRate: 10, ctx: "128K", enabled: true },
  { name: "gpt-4o-mini", channel: "OpenAI 兼容", inputRate: 0.15, outputRate: 0.6, ctx: "128K", enabled: true },
  { name: "o1-preview", channel: "OpenAI 兼容", inputRate: 15, outputRate: 60, ctx: "128K", enabled: true },
  { name: "claude-3-5-sonnet", channel: "Anthropic", inputRate: 3, outputRate: 15, ctx: "200K", enabled: true },
  { name: "claude-3-opus", channel: "Anthropic", inputRate: 15, outputRate: 75, ctx: "200K", enabled: true },
  { name: "gemini-1.5-pro", channel: "Gemini", inputRate: 1.25, outputRate: 5, ctx: "2M", enabled: true },
  { name: "deepseek-v3", channel: "DeepSeek", inputRate: 0.14, outputRate: 0.28, ctx: "64K", enabled: true },
  { name: "deepseek-r1", channel: "DeepSeek", inputRate: 0.55, outputRate: 2.19, ctx: "64K", enabled: true },
];

export function formatNumber(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(2) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n.toString();
}

export function formatCredits(n: number): string {
  return n.toLocaleString("zh-CN");
}

// WorkBuddy 官方账户池 — 一键签到、余额监控、自动轮询
export type WorkBuddyAccount = {
  id: number;
  uid: string;               // WorkBuddy UID（必填，账户唯一标识）
  alias: string;             // 昵称/备注名
  apiKey: string;            // JWT Token (sk-xxx 或长 JWT)
  balance: number;           // 剩余额度
  total: number;             // 初始/总额度
  status: "active" | "exhausted" | "error" | "paused";
  lastCheckin: string;       // 上次签到时间
  checkinStreak: number;     // 连续签到天数
  autoCheckin: boolean;      // 是否开启自动签到
  todayCalls: number;        // 今日已调用次数
  lastUsed: string;          // 最近调用时间
};

export const workbuddyAccounts: WorkBuddyAccount[] = [
  { id: 1, uid: "wb_8472913", alias: "主号-01", apiKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.A1b2C3d4...x9YzMq", balance: 18.42, total: 20, status: "active", lastCheckin: "今天 09:01", checkinStreak: 27, autoCheckin: true, todayCalls: 1820, lastUsed: "2 分钟前" },
  { id: 2, uid: "wb_2918374", alias: "主号-02", apiKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.D5e6F7g8...p3KnLw", balance: 12.08, total: 20, status: "active", lastCheckin: "今天 09:01", checkinStreak: 19, autoCheckin: true, todayCalls: 2480, lastUsed: "12 秒前" },
  { id: 3, uid: "wb_5710284", alias: "备用-03", apiKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.H9i0J1k2...m7QrTx", balance: 5.31, total: 20, status: "active", lastCheckin: "今天 09:02", checkinStreak: 14, autoCheckin: true, todayCalls: 980, lastUsed: "1 分钟前" },
  { id: 4, uid: "wb_6634921", alias: "备用-04", apiKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.L3m4N5o6...n8VwYz", balance: 0.04, total: 20, status: "exhausted", lastCheckin: "今天 09:02", checkinStreak: 31, autoCheckin: true, todayCalls: 3240, lastUsed: "5 分钟前" },
  { id: 5, uid: "wb_9018273", alias: "新增-05", apiKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.P7q8R9s0...c2DfGh", balance: 20.00, total: 20, status: "active", lastCheckin: "今天 09:03", checkinStreak: 3, autoCheckin: true, todayCalls: 0, lastUsed: "—" },
  { id: 6, uid: "wb_4521087", alias: "测试-06", apiKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.T1u2V3w4...j5KlMn", balance: 0.00, total: 20, status: "error", lastCheckin: "失败 (Token 失效)", checkinStreak: 0, autoCheckin: false, todayCalls: 0, lastUsed: "—" },
  { id: 7, uid: "wb_3309128", alias: "备用-07", apiKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.X5y6Z7a8...b9CdEf", balance: 16.72, total: 20, status: "active", lastCheckin: "今天 09:03", checkinStreak: 22, autoCheckin: true, todayCalls: 1120, lastUsed: "30 秒前" },
  { id: 8, uid: "wb_7891023", alias: "暂停-08", apiKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.G1h2I3j4...k5LmNo", balance: 9.80, total: 20, status: "paused", lastCheckin: "3 天前", checkinStreak: 0, autoCheckin: false, todayCalls: 0, lastUsed: "3 天前" },
];
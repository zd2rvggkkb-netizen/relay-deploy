import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Plus, Edit2, Trash2, Network, Upload, Sparkles, CheckCircle2, AlertTriangle,
  RefreshCw, Calendar, Zap, Pause, Play, Copy, Eye, EyeOff, ShieldCheck, Wallet,
} from "lucide-react";
import { TopBar } from "@/components/layout/top-bar";
import { PageSection } from "@/components/layout/page-section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { channels, formatNumber, workbuddyAccounts, type WorkBuddyAccount } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/channels")({
  head: () => ({ meta: [{ title: "上游渠道 — Relay Admin" }] }),
  component: ChannelsPage,
});

function ChannelsPage() {
  return (
    <>
      <TopBar
        title="上游渠道"
        description="WorkBuddy 账户池、Key 轮询、自动签到、余额监控一站管理"
      />
      <div className="p-6">
        <Tabs defaultValue="workbuddy" className="space-y-6">
          <TabsList className="bg-surface/60 backdrop-blur">
            <TabsTrigger value="workbuddy" className="gap-1.5">
              <Sparkles className="h-3.5 w-3.5" /> WorkBuddy 官方账户池
            </TabsTrigger>
            <TabsTrigger value="other">其他上游渠道</TabsTrigger>
          </TabsList>

          <TabsContent value="workbuddy" className="space-y-6 mt-0">
            <WorkBuddyPanel />
          </TabsContent>

          <TabsContent value="other" className="space-y-6 mt-0">
            <OtherChannelsPanel />
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}

/* ============================================================== */
/*                    WorkBuddy 官方账户池面板                       */
/* ============================================================== */
function WorkBuddyPanel() {
  const [accounts, setAccounts] = useState<WorkBuddyAccount[]>(workbuddyAccounts);
  const [autoRotate, setAutoRotate] = useState(true);
  const [autoSwitchOnEmpty, setAutoSwitchOnEmpty] = useState(true);
  const [autoCheckinAll, setAutoCheckinAll] = useState(true);
  const [lowBalanceThreshold, setLowBalanceThreshold] = useState(1);

  const active = accounts.filter((a) => a.status === "active");
  const totalBalance = accounts.reduce((s, a) => s + a.balance, 0);
  const totalCalls = accounts.reduce((s, a) => s + a.todayCalls, 0);
  const exhausted = accounts.filter((a) => a.status === "exhausted").length;
  const errored = accounts.filter((a) => a.status === "error").length;

  const checkinAll = () => {
    toast.loading("正在为 " + accounts.filter((a) => a.autoCheckin).length + " 个账户执行签到...", { id: "ci" });
    setTimeout(() => {
      setAccounts((prev) =>
        prev.map((a) =>
          a.autoCheckin && a.status !== "error"
            ? { ...a, lastCheckin: "刚刚", checkinStreak: a.checkinStreak + 1, balance: Math.min(a.total, a.balance + 2) }
            : a,
        ),
      );
      toast.success("签到完成，每个账户 +2 额度", { id: "ci" });
    }, 1200);
  };

  const refreshBalance = () => {
    toast.loading("正在查询所有账户余额...", { id: "rb" });
    setTimeout(() => toast.success("余额已刷新", { id: "rb" }), 900);
  };

  return (
    <>
      {/* 顶部 hero 卡 */}
      <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8 ring-glow">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
        <div className="relative grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <div className="flex items-center gap-2">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-glow">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-xl font-bold">WorkBuddy 官方</h2>
                  <Badge className="bg-success/15 text-success border-success/30">运行中</Badge>
                </div>
                <div className="text-xs text-muted-foreground font-mono">https://api.workbuddy.com/v1</div>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <HeroStat label="账户池" value={accounts.length.toString()} sub={`${active.length} 在线`} />
              <HeroStat label="可用余额" value={`$${totalBalance.toFixed(2)}`} sub="自动汇总" accent="primary" />
              <HeroStat label="今日调用" value={formatNumber(totalCalls)} sub="累计请求数" />
              <HeroStat
                label="异常账户"
                value={(exhausted + errored).toString()}
                sub={`${exhausted} 枯竭 / ${errored} 失败`}
                accent={exhausted + errored > 0 ? "warning" : undefined}
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-2 lg:flex-col">
            <AddAccountDialog onAdd={(acc) => setAccounts((p) => [...p, acc])} />
            <ImportAccountsDialog onImport={(list) => setAccounts((p) => [...p, ...list])} />
            <Button variant="outline" onClick={refreshBalance}>
              <RefreshCw className="mr-1.5 h-4 w-4" /> 刷新余额
            </Button>
            <Button onClick={checkinAll} className="bg-gradient-to-br from-success to-primary text-primary-foreground shadow-glow hover:opacity-90">
              <Calendar className="mr-1.5 h-4 w-4" /> 一键签到所有账户
            </Button>
          </div>
        </div>
      </div>

      {/* 自动化策略 */}
      <PageSection title="自动化策略" description="开箱即用 · 全程无感托管">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <StrategyToggle
            icon={<RefreshCw className="h-4 w-4" />}
            title="账户自动轮询"
            desc="每次请求按权重 + 余额分配到不同账户，单账户压力均匀分散"
            checked={autoRotate}
            onChange={setAutoRotate}
          />
          <StrategyToggle
            icon={<Zap className="h-4 w-4" />}
            title="余额枯竭自动切换"
            desc="检测到账户余额 < 阈值时，立即将该账户暂停并切换到下一可用账户，对用户无感"
            checked={autoSwitchOnEmpty}
            onChange={setAutoSwitchOnEmpty}
          />
          <StrategyToggle
            icon={<Calendar className="h-4 w-4" />}
            title="每日定时自动签到"
            desc="每天 09:00 UTC+8 自动执行签到，失败重试 3 次，结果推送到设置页通知"
            checked={autoCheckinAll}
            onChange={setAutoCheckinAll}
          />
          <div className="glass rounded-2xl p-4">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Wallet className="h-4 w-4 text-warning" /> 低余额阈值
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">余额低于该值视为枯竭，自动切换</p>
            <div className="mt-3 flex items-center gap-2">
              <Input
                type="number"
                step="0.1"
                value={lowBalanceThreshold}
                onChange={(e) => setLowBalanceThreshold(parseFloat(e.target.value) || 0)}
                className="h-9"
              />
              <span className="text-sm text-muted-foreground">USD</span>
            </div>
          </div>
        </div>
      </PageSection>

      {/* 账户池表格 */}
      <PageSection
        title={`账户池 · ${accounts.length} 个`}
        description="按余额排序，绿点 = 在线，红点 = 已枯竭/失败"
        action={
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={refreshBalance}>
              <RefreshCw className="mr-1.5 h-3.5 w-3.5" /> 刷新
            </Button>
          </div>
        }
      >
        <div className="space-y-2">
          {accounts.map((a) => (
            <AccountCard
              key={a.id}
              account={a}
              threshold={lowBalanceThreshold}
              onToggle={(checked) =>
                setAccounts((prev) => prev.map((x) => (x.id === a.id ? { ...x, status: checked ? "active" : "paused" } : x)))
              }
              onCheckin={() => {
                toast.success(`${a.alias} 签到成功 +2 USD`);
                setAccounts((prev) => prev.map((x) => (x.id === a.id ? { ...x, lastCheckin: "刚刚", checkinStreak: x.checkinStreak + 1, balance: Math.min(x.total, x.balance + 2) } : x)));
              }}
              onDelete={() => {
                setAccounts((prev) => prev.filter((x) => x.id !== a.id));
                toast.success(`已移除 ${a.alias}`);
              }}
            />
          ))}
        </div>
      </PageSection>
    </>
  );
}

function HeroStat({ label, value, sub, accent }: { label: string; value: string; sub: string; accent?: "primary" | "warning" }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className={`mt-1 font-display text-2xl font-bold ${accent === "primary" ? "text-gradient" : accent === "warning" ? "text-warning" : ""}`}>{value}</div>
      <div className="mt-0.5 text-[11px] text-muted-foreground">{sub}</div>
    </div>
  );
}

function StrategyToggle({ icon, title, desc, checked, onChange }: { icon: React.ReactNode; title: string; desc: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className={`glass rounded-2xl p-4 transition ${checked ? "border-primary/40" : ""}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <span className={checked ? "text-primary" : "text-muted-foreground"}>{icon}</span>
          {title}
        </div>
        <Switch checked={checked} onCheckedChange={onChange} />
      </div>
      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{desc}</p>
    </div>
  );
}

function AccountCard({
  account,
  threshold,
  onToggle,
  onCheckin,
  onDelete,
}: {
  account: WorkBuddyAccount;
  threshold: number;
  onToggle: (v: boolean) => void;
  onCheckin: () => void;
  onDelete: () => void;
}) {
  const [showKey, setShowKey] = useState(false);
  const pct = Math.min(100, (account.balance / account.total) * 100);
  const low = account.balance < threshold;

  const statusMap = {
    active: { dot: "bg-success", text: "在线", color: "text-success" },
    exhausted: { dot: "bg-warning", text: "余额枯竭", color: "text-warning" },
    error: { dot: "bg-destructive", text: "异常", color: "text-destructive" },
    paused: { dot: "bg-muted-foreground", text: "已暂停", color: "text-muted-foreground" },
  }[account.status];

  return (
    <div className={`glass rounded-2xl p-4 transition ${low && account.status === "active" ? "border-warning/40" : ""}`}>
      <div className="grid gap-4 lg:grid-cols-[2fr_2fr_2fr_auto] lg:items-center">
        {/* 账户身份 */}
        <div className="flex min-w-0 items-center gap-3">
          <div className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 border border-border`}>
            <Sparkles className="h-4 w-4 text-primary" />
            <span className={`absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-background ${statusMap.dot}`} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="truncate text-sm font-display font-semibold">{account.alias}</span>
              <span className={`text-[10px] ${statusMap.color}`}>· {statusMap.text}</span>
            </div>
            <div className="truncate text-xs text-muted-foreground">UID: <code className="font-mono">{account.uid}</code></div>
            <div className="mt-1 flex items-center gap-1">
              <code className="truncate rounded bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                {showKey ? account.apiKey : account.apiKey.slice(0, 12) + "••••••" + account.apiKey.slice(-4)}
              </code>
              <button onClick={() => setShowKey(!showKey)} className="text-muted-foreground hover:text-foreground">
                {showKey ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
              </button>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(account.apiKey);
                  toast.success("已复制 Key");
                }}
                className="text-muted-foreground hover:text-foreground"
              >
                <Copy className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>

        {/* 余额进度 */}
        <div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">余额</span>
            <span className={`font-mono font-semibold ${low ? "text-warning" : ""}`}>
              ${account.balance.toFixed(2)} <span className="text-muted-foreground">/ ${account.total.toFixed(2)}</span>
            </span>
          </div>
          <Progress value={pct} className="mt-1.5 h-1.5" />
          {low && account.status === "active" && (
            <div className="mt-1 flex items-center gap-1 text-[10px] text-warning">
              <AlertTriangle className="h-2.5 w-2.5" /> 低于阈值，下次请求将自动切换
            </div>
          )}
        </div>

        {/* 签到 + 调用统计 */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div>
            <div className="text-muted-foreground">连续签到</div>
            <div className="mt-0.5 flex items-center gap-1 font-semibold">
              <CheckCircle2 className="h-3 w-3 text-success" /> {account.checkinStreak} 天
            </div>
            <div className="mt-0.5 text-[10px] text-muted-foreground">{account.lastCheckin}</div>
          </div>
          <div>
            <div className="text-muted-foreground">今日调用</div>
            <div className="mt-0.5 font-mono font-semibold">{account.todayCalls.toLocaleString()}</div>
            <div className="mt-0.5 text-[10px] text-muted-foreground">最近 {account.lastUsed}</div>
          </div>
        </div>

        {/* 操作 */}
        <div className="flex items-center justify-end gap-1">
          <Button size="sm" variant="ghost" onClick={onCheckin} disabled={account.status === "error"} title="立即签到">
            <Calendar className="h-3.5 w-3.5" />
          </Button>
          <Button size="sm" variant="ghost" onClick={() => onToggle(account.status !== "active")} title={account.status === "active" ? "暂停" : "启用"}>
            {account.status === "active" ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </Button>
          <Button size="sm" variant="ghost" title="编辑">
            <Edit2 className="h-3.5 w-3.5" />
          </Button>
          <Button size="sm" variant="ghost" onClick={onDelete} className="text-destructive" title="删除">
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}

/* -------------------- 添加 / 导入账户对话框 -------------------- */
function AddAccountDialog({ onAdd }: { onAdd: (a: WorkBuddyAccount) => void }) {
  const [open, setOpen] = useState(false);
  const [uid, setUid] = useState("");
  const [alias, setAlias] = useState("");
  const [apiKey, setApiKey] = useState("");

  const submit = () => {
    if (!uid.trim()) return toast.error("请填写 UID");
    if (!apiKey.trim()) return toast.error("请填写 JWT Token");
    onAdd({
      id: Date.now(),
      uid: uid.trim(),
      alias: alias.trim() || `新增-${Math.floor(Math.random() * 99)}`,
      apiKey: apiKey.trim(),
      balance: 20,
      total: 20,
      status: "active",
      lastCheckin: "—",
      checkinStreak: 0,
      autoCheckin: true,
      todayCalls: 0,
      lastUsed: "—",
    });
    toast.success("账户已加入账户池");
    setOpen(false);
    setUid(""); setAlias(""); setApiKey("");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-glow hover:opacity-90">
          <Plus className="mr-1.5 h-4 w-4" /> 添加 WorkBuddy 账户
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>添加 WorkBuddy 账户</DialogTitle>
          <DialogDescription>填入 UID、昵称、JWT Token，加入账户池后会自动参与轮询和签到</DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label>UID <span className="text-destructive">*</span></Label>
              <Input placeholder="wb_xxxxxxx" value={uid} onChange={(e) => setUid(e.target.value)} className="font-mono" />
            </div>
            <div className="space-y-2">
              <Label>昵称（别名）</Label>
              <Input placeholder="主号-09" value={alias} onChange={(e) => setAlias(e.target.value)} />
            </div>
          </div>
          <div className="space-y-2">
            <Label>JWT Token <span className="text-destructive">*</span></Label>
            <Textarea placeholder="eyJhbGciOiJIUzI1NiIs..." value={apiKey} onChange={(e) => setApiKey(e.target.value)} className="font-mono text-xs min-h-[88px]" />
          </div>
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5 font-medium text-primary"><ShieldCheck className="h-3.5 w-3.5" /> 加入后自动开启</div>
            <ul className="mt-1.5 space-y-0.5 ml-5 list-disc">
              <li>每日 09:00 自动签到领取额度</li>
              <li>参与请求轮询，余额低于阈值时自动避让</li>
              <li>余额查询每 10 分钟刷新</li>
            </ul>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>取消</Button>
          <Button onClick={submit} className="bg-gradient-to-br from-primary to-accent text-primary-foreground">添加</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function ImportAccountsDialog({ onImport }: { onImport: (list: WorkBuddyAccount[]) => void }) {
  const [open, setOpen] = useState(false);
  const [bulk, setBulk] = useState("");

  const submit = () => {
    const lines = bulk.split("\n").map((l) => l.trim()).filter(Boolean);
    if (!lines.length) return toast.error("请粘贴账户列表");
    const list: WorkBuddyAccount[] = lines.map((line, i) => {
      // 格式：UID,昵称,Token  （昵称可省略）
      const parts = line.split(",").map((s) => s.trim());
      const [uid, aliasOrToken, maybeToken] = parts;
      const hasAlias = parts.length >= 3;
      const alias = hasAlias ? aliasOrToken : `批量-${i + 1}`;
      const token = hasAlias ? maybeToken : aliasOrToken;
      return {
        id: Date.now() + i,
        uid: uid || `wb_bulk_${i}`,
        alias,
        apiKey: token || "TOKEN_MISSING",
        balance: 20, total: 20, status: "active",
        lastCheckin: "—", checkinStreak: 0, autoCheckin: true,
        todayCalls: 0, lastUsed: "—",
      };
    });
    onImport(list);
    toast.success(`已批量导入 ${list.length} 个账户`);
    setOpen(false);
    setBulk("");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Upload className="mr-1.5 h-4 w-4" /> 批量导入
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>批量导入 WorkBuddy 账户</DialogTitle>
          <DialogDescription>一行一个账户，格式：<code className="font-mono">UID,昵称,JWT_TOKEN</code>（昵称可省略 → <code className="font-mono">UID,TOKEN</code>）</DialogDescription>
        </DialogHeader>
        <Textarea
          value={bulk}
          onChange={(e) => setBulk(e.target.value)}
          placeholder={"wb_8472913,主号-01,eyJhbGc...xxx\nwb_2918374,主号-02,eyJhbGc...yyy\nwb_5710284,eyJhbGc...zzz"}
          className="min-h-[180px] font-mono text-xs"
        />
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>取消</Button>
          <Button onClick={submit} className="bg-gradient-to-br from-primary to-accent text-primary-foreground">导入</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/* ============================================================== */
/*                       其他上游渠道面板                            */
/* ============================================================== */
function OtherChannelsPanel() {
  return (
    <>
      <div className="flex justify-end">
        <AddChannelDialog />
      </div>

      <div className="grid gap-4 sm:grid-cols-4">
        <div className="glass rounded-2xl p-5"><div className="text-xs uppercase text-muted-foreground">活跃渠道</div><div className="mt-2 font-display text-3xl font-bold">{channels.filter(c => c.status === "active").length}</div></div>
        <div className="glass rounded-2xl p-5"><div className="text-xs uppercase text-muted-foreground">上游 Keys 总数</div><div className="mt-2 font-display text-3xl font-bold">{channels.reduce((s, c) => s + c.keys, 0)}</div></div>
        <div className="glass rounded-2xl p-5"><div className="text-xs uppercase text-muted-foreground">支持模型</div><div className="mt-2 font-display text-3xl font-bold">{channels.reduce((s, c) => s + c.models, 0)}</div></div>
        <div className="glass rounded-2xl p-5"><div className="text-xs uppercase text-muted-foreground">今日调用</div><div className="mt-2 font-display text-3xl font-bold text-gradient">{formatNumber(channels.reduce((s, c) => s + c.calls, 0))}</div></div>
      </div>

      <PageSection title="渠道列表" description="按权重自动负载均衡，失败自动重试">
          <div className="space-y-3">
            {channels.filter((c) => c.name !== "WorkBuddy-官方").map((c) => (
              <div key={c.id} className="glass rounded-2xl p-5">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:flex sm:flex-wrap sm:justify-between">
                  <div className="flex min-w-0 items-center gap-4">
                    <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${c.status === "active" ? "bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30" : "bg-muted border border-border"}`}>
                      <Network className={`h-5 w-5 ${c.status === "active" ? "text-primary" : "text-muted-foreground"}`} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="truncate font-display font-semibold">{c.name}</span>
                        <Badge variant="outline" className="bg-surface text-[10px]">{c.type}</Badge>
                      </div>
                      <div className="mt-0.5 truncate text-xs text-muted-foreground font-mono">{c.baseUrl}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch checked={c.status === "active"} />
                    <Button size="icon" variant="ghost" className="h-8 w-8"><Edit2 className="h-3.5 w-3.5" /></Button>
                    <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive"><Trash2 className="h-3.5 w-3.5" /></Button>
                  </div>
                </div>
                {c.status === "active" && (
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5 pt-4 border-t border-border/50">
                    <Stat label="Keys" value={c.keys.toString()} />
                    <Stat label="模型数" value={c.models.toString()} />
                    <Stat label="权重" value={c.weight.toString()} />
                    <Stat label="成功率" value={`${c.success}%`} accent={c.success >= 99 ? "success" : "warning"} />
                    <Stat label="延迟" value={`${c.latency}ms`} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </PageSection>
    </>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: "success" | "warning" }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className={`mt-0.5 font-mono text-sm font-semibold ${accent === "success" ? "text-success" : accent === "warning" ? "text-warning" : ""}`}>{value}</div>
    </div>
  );
}

/* ============================================================== */
/*                  添加渠道向导（含本地 Ollama）                    */
/* ============================================================== */
type ChannelType = "openai" | "anthropic" | "gemini" | "azure" | "ollama" | "vllm" | "custom";

const CHANNEL_PRESETS: Record<ChannelType, { label: string; baseUrl: string; models: string; needKey: boolean; hint: string }> = {
  openai:    { label: "OpenAI 兼容（DeepSeek / Kimi / 智谱）", baseUrl: "https://api.deepseek.com/v1", models: "deepseek-v3,deepseek-r1", needKey: true,  hint: "适配任何 OpenAI 协议的服务商，一行一个 Key，自动轮询" },
  anthropic: { label: "Anthropic Claude",                   baseUrl: "https://api.anthropic.com",   models: "claude-3-5-sonnet,claude-3-opus", needKey: true, hint: "Claude 原生协议" },
  gemini:    { label: "Google Gemini",                      baseUrl: "https://generativelanguage.googleapis.com", models: "gemini-1.5-pro,gemini-1.5-flash", needKey: true, hint: "Google AI Studio Key" },
  azure:     { label: "Azure OpenAI",                       baseUrl: "https://YOUR-RESOURCE.openai.azure.com", models: "gpt-4o,gpt-4o-mini", needKey: true, hint: "Azure 部署端点 + Key" },
  ollama:    { label: "Ollama 本地模型（推荐）",              baseUrl: "http://192.168.1.100:11434", models: "llama3.1:8b,qwen2.5:14b", needKey: false, hint: "你自己部署的 Ollama 服务，填内网/局域网 IP 即可，点「探测」自动发现模型" },
  vllm:      { label: "vLLM / LMDeploy / SGLang（本地）",     baseUrl: "http://192.168.1.100:8000/v1", models: "Qwen2.5-72B-Instruct", needKey: false, hint: "本地推理框架，OpenAI 兼容协议" },
  custom:    { label: "自定义 HTTP",                          baseUrl: "https://example.com/v1", models: "custom-model", needKey: false, hint: "高级模式：任意接口，需在保存后配置字段映射" },
};

function AddChannelDialog() {
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<ChannelType>("openai");
  const preset = CHANNEL_PRESETS[type];
  const [name, setName] = useState("");
  const [baseUrl, setBaseUrl] = useState(preset.baseUrl);
  const [keys, setKeys] = useState("");
  const [models, setModels] = useState(preset.models);
  const [weight, setWeight] = useState("100");

  const isLocal = type === "ollama" || type === "vllm";

  const onTypeChange = (v: string) => {
    const t = v as ChannelType;
    setType(t);
    setBaseUrl(CHANNEL_PRESETS[t].baseUrl);
    setModels(CHANNEL_PRESETS[t].models);
  };

  const probeOllama = () => {
    if (!baseUrl.trim()) return toast.error("先填 Base URL");
    toast.loading("探测中：尝试 GET " + baseUrl.replace(/\/$/, "") + "/api/tags ...", { id: "probe" });
    // 真实探测需要后端转发（避免浏览器 CORS 与混合内容）
    setTimeout(() => {
      toast.error("探测失败：浏览器无法直接跨域请求本地 Ollama。需要先启用 Lovable Cloud 由服务端代为探测。", { id: "probe", duration: 6000 });
    }, 800);
  };

  const save = () => {
    if (!name.trim()) return toast.error("请填写渠道名称");
    if (!baseUrl.trim()) return toast.error("请填写 Base URL");
    if (preset.needKey && !keys.trim()) return toast.error("该类型需要至少一个 API Key");
    toast.success(`渠道「${name}」已添加 (前端示意，需后端持久化)`);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-glow hover:opacity-90">
          <Plus className="mr-1 h-4 w-4" /> 添加渠道
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>添加新渠道</DialogTitle>
          <DialogDescription>支持云端 API、本地 Ollama / vLLM 等推理服务，统一加入轮询池</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label>渠道类型</Label>
            <Select value={type} onValueChange={onTypeChange}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {(Object.entries(CHANNEL_PRESETS) as [ChannelType, typeof preset][]).map(([k, v]) => (
                  <SelectItem key={k} value={k}>{v.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="rounded-lg border border-border/60 bg-surface/40 p-2.5 text-xs text-muted-foreground">{preset.hint}</div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2"><Label>名称 <span className="text-destructive">*</span></Label>
              <Input placeholder={isLocal ? "本地-Qwen-72B" : "DeepSeek-官方"} value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="space-y-2"><Label>权重</Label>
              <Input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Base URL <span className="text-destructive">*</span></Label>
            <div className="flex gap-2">
              <Input value={baseUrl} onChange={(e) => setBaseUrl(e.target.value)} className="font-mono text-xs" />
              {isLocal && (
                <Button variant="outline" onClick={probeOllama} className="shrink-0">
                  <RefreshCw className="mr-1 h-3.5 w-3.5" /> 探测模型
                </Button>
              )}
            </div>
            {isLocal && (
              <div className="text-[11px] text-muted-foreground">
                ✅ 支持内网 IP（如 <code className="font-mono">http://192.168.1.x:11434</code>）—— 由后端服务器直连，绕过浏览器跨域限制
              </div>
            )}
          </div>

          {preset.needKey ? (
            <div className="space-y-2">
              <Label>API Keys <span className="text-destructive">*</span> <span className="text-xs text-muted-foreground">(一行一个，自动轮询)</span></Label>
              <Textarea placeholder="sk-xxx&#10;sk-yyy&#10;sk-zzz" value={keys} onChange={(e) => setKeys(e.target.value)} className="min-h-[88px] font-mono text-xs" />
            </div>
          ) : (
            <div className="rounded-lg border border-success/30 bg-success/5 p-3 text-xs text-success-foreground">
              <div className="flex items-center gap-1.5 font-medium text-success"><ShieldCheck className="h-3.5 w-3.5" /> 本地推理无需 API Key</div>
              <div className="mt-1 text-muted-foreground">如果你给本地服务设置了 token 鉴权，可在「高级」中填入；否则留空</div>
            </div>
          )}

          <div className="space-y-2">
            <Label>模型列表 <span className="text-xs text-muted-foreground">(逗号分隔；Ollama/vLLM 可点上面「探测模型」自动填充)</span></Label>
            <Input value={models} onChange={(e) => setModels(e.target.value)} className="font-mono text-xs" />
          </div>

          <details className="rounded-lg border border-border/60 bg-surface/30 p-3">
            <summary className="cursor-pointer text-sm font-medium">高级选项</summary>
            <div className="mt-3 space-y-3">
              <div className="space-y-2"><Label>超时 (秒)</Label><Input type="number" defaultValue="300" /></div>
              <div className="space-y-2">
                <Label>模型重定向 <span className="text-xs text-muted-foreground">(JSON：用户请求模型 → 实际下发模型)</span></Label>
                <Textarea placeholder='{"gpt-4": "qwen2.5:14b"}' className="font-mono text-xs" />
              </div>
              <div className="space-y-2"><Label>自定义请求头 (JSON)</Label>
                <Textarea placeholder='{"Authorization": "Bearer xxx"}' className="font-mono text-xs" />
              </div>
            </div>
          </details>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => toast.message("测试连接需后端代为发起，启用 Lovable Cloud 后生效")}>测试连接</Button>
          <Button onClick={save} className="bg-gradient-to-br from-primary to-accent text-primary-foreground">保存渠道</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
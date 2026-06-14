import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, Coins, KeyRound, Zap, Copy, ArrowRight, BarChart3, CheckCircle2 } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import { TopBar } from "@/components/layout/top-bar";
import { StatCard } from "@/components/stat-card";
import { PageSection } from "@/components/layout/page-section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { overviewStats, usageTrend, tokens, formatCredits, formatNumber, callLogs } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/app/")({
  head: () => ({ meta: [{ title: "仪表盘 — Relay Console" }] }),
  component: Dashboard,
});

function Dashboard() {
  return (
    <>
      <TopBar title="仪表盘" description="账户与调用概览" />
      <div className="p-6 space-y-6">
        {/* Welcome / Hero */}
        <div className="glass relative overflow-hidden rounded-3xl p-8">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-br from-primary/30 to-accent/20 blur-3xl" />
          <div className="relative grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-primary">欢迎回来 · Pro 会员</div>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight">你的剩余积分</h1>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-display text-5xl font-bold text-gradient">{formatCredits(1_280_500)}</span>
                <span className="text-sm text-muted-foreground">≈ 256 万 tokens · gpt-4o</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button asChild className="bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-glow hover:opacity-90">
                  <Link to="/app/billing">充值 / 兑换 <ArrowRight className="ml-1.5 h-4 w-4" /></Link>
                </Button>
                <Button asChild variant="outline"><Link to="/app/tokens">管理 API 令牌</Link></Button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="总调用次数" value={formatNumber(overviewStats.totalCalls)} delta={{ value: 18 }} icon={Activity} accent="primary" />
          <StatCard label="Token 消耗" value={formatNumber(overviewStats.totalTokens)} delta={{ value: 24 }} icon={Zap} accent="accent" />
          <StatCard label="活跃令牌" value={overviewStats.activeKeys} delta={{ value: 0 }} icon={KeyRound} accent="success" />
          <StatCard label="成功率" value={`${overviewStats.successRate}%`} delta={{ value: 0.3 }} icon={CheckCircle2} accent="warning" />
        </div>

        {/* Chart + Quick-start */}
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="glass rounded-2xl p-6 lg:col-span-2">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="font-display text-base font-semibold">14 天调用趋势</h3>
                <p className="text-xs text-muted-foreground">每日调用量与 Token 消耗</p>
              </div>
              <Badge variant="outline" className="border-success/30 bg-success/10 text-success">实时</Badge>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={usageTrend} margin={{ left: -20, top: 5 }}>
                  <defs>
                    <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.78 0.16 195)" stopOpacity={0.6} />
                      <stop offset="100%" stopColor="oklch(0.78 0.16 195)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                  <XAxis dataKey="date" stroke="var(--color-muted-foreground)" fontSize={11} />
                  <YAxis stroke="var(--color-muted-foreground)" fontSize={11} />
                  <Tooltip
                    contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 12, fontSize: 12 }}
                    labelStyle={{ color: "var(--color-foreground)" }}
                  />
                  <Area type="monotone" dataKey="calls" stroke="oklch(0.78 0.16 195)" strokeWidth={2} fill="url(#g1)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass rounded-2xl p-6">
            <h3 className="font-display text-base font-semibold">快速接入</h3>
            <p className="mt-1 text-xs text-muted-foreground">复制下方代码到你的客户端</p>
            <div className="mt-4 rounded-xl border border-border bg-background p-4 font-mono text-xs leading-relaxed">
              <div className="text-muted-foreground"># OpenAI 兼容接口</div>
              <div className="mt-2"><span className="text-accent">Base URL:</span></div>
              <div className="break-all text-primary">https://your-domain.com/v1</div>
              <div className="mt-2"><span className="text-accent">API Key:</span></div>
              <div className="text-primary">sk-rly-prod-7Hk9...x4mZ</div>
            </div>
            <Button size="sm" variant="outline" className="mt-4 w-full" onClick={() => { navigator.clipboard.writeText("https://your-domain.com/v1"); toast.success("已复制 Base URL"); }}>
              <Copy className="mr-1.5 h-3.5 w-3.5" /> 复制配置
            </Button>
            <Button asChild size="sm" variant="ghost" className="mt-2 w-full">
              <Link to="/app/docs">查看完整文档 <ArrowRight className="ml-1 h-3 w-3" /></Link>
            </Button>
          </div>
        </div>

        {/* Tokens overview */}
        <PageSection
          title="我的 API 令牌"
          description="管理与监控所有 sk-key 配额"
          action={<Button asChild size="sm" variant="outline"><Link to="/app/tokens">全部令牌 <ArrowRight className="ml-1 h-3 w-3" /></Link></Button>}
        >
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {tokens.filter(t => t.status === "active").slice(0, 3).map((t) => {
              const pct = (t.used / t.quota) * 100;
              return (
                <div key={t.id} className="glass rounded-2xl p-5">
                  <div className="flex items-start justify-between">
                    <div className="min-w-0">
                      <div className="font-semibold">{t.name}</div>
                      <code className="mt-1 block truncate font-mono text-xs text-muted-foreground">{t.key}</code>
                    </div>
                    <Badge variant="outline" className="border-success/30 bg-success/10 text-success">活跃</Badge>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                    <span>已用 {formatNumber(t.used)}</span>
                    <span>配额 {formatNumber(t.quota)}</span>
                  </div>
                  <Progress value={pct} className="mt-1.5 h-1.5" />
                </div>
              );
            })}
          </div>
        </PageSection>

        {/* Recent logs preview */}
        <PageSection
          title="最近调用"
          action={<Button asChild size="sm" variant="outline"><Link to="/app/usage">查看全部 <ArrowRight className="ml-1 h-3 w-3" /></Link></Button>}
        >
          <div className="glass overflow-hidden rounded-2xl">
            <table className="w-full text-sm">
              <thead className="border-b border-border bg-surface/50 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 text-left font-medium">时间</th>
                  <th className="px-5 py-3 text-left font-medium">模型</th>
                  <th className="px-5 py-3 text-right font-medium">Token</th>
                  <th className="px-5 py-3 text-right font-medium">耗时</th>
                  <th className="px-5 py-3 text-right font-medium">状态</th>
                </tr>
              </thead>
              <tbody>
                {callLogs.slice(0, 5).map((l) => (
                  <tr key={l.id} className="border-b border-border/50 last:border-0 hover:bg-surface/30">
                    <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{l.time.slice(11)}</td>
                    <td className="px-5 py-3"><Badge variant="outline" className="bg-surface font-mono text-[11px]">{l.model}</Badge></td>
                    <td className="px-5 py-3 text-right font-mono text-xs">{formatNumber(l.promptTokens + l.completionTokens)}</td>
                    <td className="px-5 py-3 text-right font-mono text-xs text-muted-foreground">{l.latency}ms</td>
                    <td className="px-5 py-3 text-right">
                      <Badge variant="outline" className={l.status === "success" ? "border-success/30 bg-success/10 text-success" : "border-destructive/30 bg-destructive/10 text-destructive"}>{l.status === "success" ? "成功" : "失败"}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </PageSection>
      </div>
    </>
  );
}
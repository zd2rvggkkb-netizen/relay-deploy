import { createFileRoute } from "@tanstack/react-router";
import { Users, Activity, Coins, Network, Server, AlertCircle } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Cell, Pie, PieChart, Legend } from "recharts";
import { TopBar } from "@/components/layout/top-bar";
import { StatCard } from "@/components/stat-card";
import { PageSection } from "@/components/layout/page-section";
import { Badge } from "@/components/ui/badge";
import { channels, usageTrend, modelDistribution, formatNumber, users } from "@/lib/mock-data";

export const Route = createFileRoute("/admin/")({
  head: () => ({ meta: [{ title: "管理后台 — Relay Admin" }] }),
  component: AdminDashboard,
});

function AdminDashboard() {
  return (
    <>
      <TopBar title="管理仪表盘" description="系统总览与健康监控" />
      <div className="p-6 space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="注册用户" value={users.length * 412} delta={{ value: 12 }} icon={Users} accent="primary" />
          <StatCard label="今日调用" value={formatNumber(184_320)} delta={{ value: 28 }} icon={Activity} accent="accent" />
          <StatCard label="今日收入" value="¥4,820" delta={{ value: 18 }} icon={Coins} accent="success" />
          <StatCard label="活跃渠道" value={`${channels.filter(c => c.status === "active").length}/${channels.length}`} icon={Network} accent="warning" />
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <div className="glass rounded-2xl p-6 lg:col-span-2">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="font-display text-base font-semibold">全平台调用趋势</h3>
                <p className="text-xs text-muted-foreground">所有用户调用聚合</p>
              </div>
              <Badge variant="outline" className="border-success/30 bg-success/10 text-success">
                <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-success animate-pulse" />实时
              </Badge>
            </div>
            <div className="h-72">
              <ResponsiveContainer>
                <AreaChart data={usageTrend} margin={{ left: -10 }}>
                  <defs>
                    <linearGradient id="ga" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.78 0.16 195)" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="oklch(0.78 0.16 195)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gb" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.7 0.2 295)" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="oklch(0.7 0.2 295)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                  <XAxis dataKey="date" stroke="var(--color-muted-foreground)" fontSize={11} />
                  <YAxis stroke="var(--color-muted-foreground)" fontSize={11} />
                  <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 12, fontSize: 12 }} />
                  <Area type="monotone" dataKey="calls" stroke="oklch(0.78 0.16 195)" strokeWidth={2} fill="url(#ga)" />
                  <Area type="monotone" dataKey="cost" stroke="oklch(0.7 0.2 295)" strokeWidth={2} fill="url(#gb)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass rounded-2xl p-6">
            <h3 className="font-display text-base font-semibold mb-4">模型使用分布</h3>
            <div className="h-72">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={modelDistribution} dataKey="value" innerRadius={55} outerRadius={90} paddingAngle={3}>
                    {modelDistribution.map((e, i) => <Cell key={i} fill={`var(--color-chart-${i+1})`} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 12, fontSize: 12 }} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* System health */}
        <PageSection title="渠道健康度" description="实时监控所有上游 API 状态">
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {channels.filter(c => c.status === "active").map((c) => (
              <div key={c.id} className="glass rounded-2xl p-5">
                <div className="flex items-start justify-between">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <Server className="h-4 w-4 text-primary" />
                      <span className="font-semibold truncate">{c.name}</span>
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground truncate">{c.baseUrl}</div>
                  </div>
                  <Badge variant="outline" className={c.success >= 99 ? "border-success/30 bg-success/10 text-success" : "border-warning/30 bg-warning/10 text-warning"}>
                    {c.success}%
                  </Badge>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                  <div><div className="font-mono text-base font-semibold">{c.keys}</div><div className="text-[10px] text-muted-foreground uppercase">Keys</div></div>
                  <div><div className="font-mono text-base font-semibold">{formatNumber(c.calls)}</div><div className="text-[10px] text-muted-foreground uppercase">调用</div></div>
                  <div><div className="font-mono text-base font-semibold">{c.latency}<span className="text-xs">ms</span></div><div className="text-[10px] text-muted-foreground uppercase">延迟</div></div>
                </div>
              </div>
            ))}
          </div>
        </PageSection>

        {/* Alerts */}
        <PageSection title="近期告警">
          <div className="glass rounded-2xl divide-y divide-border/50">
            {[
              { level: "warning", title: "OpenAI 直连渠道延迟偏高", time: "10 分钟前", desc: "平均响应 1240ms，建议增加渠道权重" },
              { level: "info", title: "WorkBuddy 渠道自动新增 2 个 Key", time: "1 小时前", desc: "已通过测试，已加入轮询" },
              { level: "destructive", title: "用户 mike@corp.com 余额耗尽", time: "3 小时前", desc: "API 调用已暂停" },
            ].map((a, i) => (
              <div key={i} className="flex items-start gap-3 p-4">
                <div className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg ${a.level === "warning" ? "bg-warning/15 text-warning" : a.level === "destructive" ? "bg-destructive/15 text-destructive" : "bg-primary/15 text-primary"}`}>
                  <AlertCircle className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <div className="truncate font-medium">{a.title}</div>
                    <div className="text-xs text-muted-foreground whitespace-nowrap">{a.time}</div>
                  </div>
                  <div className="mt-0.5 text-sm text-muted-foreground">{a.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </PageSection>
      </div>
    </>
  );
}
import { createFileRoute } from "@tanstack/react-router";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from "recharts";
import { TopBar } from "@/components/layout/top-bar";
import { PageSection } from "@/components/layout/page-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { callLogs, modelDistribution, usageTrend, formatNumber } from "@/lib/mock-data";
import { Download, Search } from "lucide-react";

export const Route = createFileRoute("/app/usage")({
  head: () => ({ meta: [{ title: "使用日志 — Relay Console" }] }),
  component: UsagePage,
});

function UsagePage() {
  return (
    <>
      <TopBar title="使用日志" description="实时调用记录与统计分析" actions={
        <Button variant="outline" size="sm"><Download className="mr-1.5 h-4 w-4" /> 导出 CSV</Button>
      } />
      <div className="p-6 space-y-6">
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="glass rounded-2xl p-6 lg:col-span-2">
            <h3 className="font-display text-base font-semibold mb-4">Token 消耗趋势</h3>
            <div className="h-64">
              <ResponsiveContainer>
                <BarChart data={usageTrend} margin={{ left: -10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                  <XAxis dataKey="date" stroke="var(--color-muted-foreground)" fontSize={11} />
                  <YAxis stroke="var(--color-muted-foreground)" fontSize={11} tickFormatter={(v) => formatNumber(v as number)} />
                  <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 12, fontSize: 12 }} />
                  <Bar dataKey="tokens" fill="oklch(0.78 0.16 195)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="glass rounded-2xl p-6">
            <h3 className="font-display text-base font-semibold mb-4">模型分布</h3>
            <div className="h-64">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={modelDistribution} dataKey="value" innerRadius={50} outerRadius={80} paddingAngle={3}>
                    {modelDistribution.map((e, i) => <Cell key={i} fill={`var(--color-chart-${i+1})`} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 12, fontSize: 12 }} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <PageSection title="调用记录" description="支持筛选时间、模型、状态">
          <div className="glass rounded-2xl p-4">
            <div className="mb-4 flex flex-wrap gap-2">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="搜索 token / 模型..." className="pl-9 bg-surface" />
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="w-36 bg-surface"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部模型</SelectItem>
                  <SelectItem value="gpt-4o">gpt-4o</SelectItem>
                  <SelectItem value="claude">claude-3.5-sonnet</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="7d">
                <SelectTrigger className="w-32 bg-surface"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="1d">今天</SelectItem>
                  <SelectItem value="7d">最近 7 天</SelectItem>
                  <SelectItem value="30d">最近 30 天</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-3 py-3 text-left font-medium">时间</th>
                    <th className="px-3 py-3 text-left font-medium">令牌</th>
                    <th className="px-3 py-3 text-left font-medium">模型</th>
                    <th className="px-3 py-3 text-left font-medium">渠道</th>
                    <th className="px-3 py-3 text-right font-medium">输入</th>
                    <th className="px-3 py-3 text-right font-medium">输出</th>
                    <th className="px-3 py-3 text-right font-medium">耗时</th>
                    <th className="px-3 py-3 text-right font-medium">积分</th>
                    <th className="px-3 py-3 text-right font-medium">状态</th>
                  </tr>
                </thead>
                <tbody>
                  {callLogs.map((l) => (
                    <tr key={l.id} className="border-b border-border/50 last:border-0 hover:bg-surface/30">
                      <td className="px-3 py-3 font-mono text-xs text-muted-foreground whitespace-nowrap">{l.time}</td>
                      <td className="px-3 py-3"><code className="text-xs">{l.token.slice(0, 16)}</code></td>
                      <td className="px-3 py-3"><Badge variant="outline" className="bg-surface font-mono text-[10px]">{l.model}</Badge></td>
                      <td className="px-3 py-3 text-xs text-muted-foreground whitespace-nowrap">{l.channel}</td>
                      <td className="px-3 py-3 text-right font-mono text-xs">{l.promptTokens}</td>
                      <td className="px-3 py-3 text-right font-mono text-xs">{l.completionTokens}</td>
                      <td className="px-3 py-3 text-right font-mono text-xs text-muted-foreground">{l.latency}ms</td>
                      <td className="px-3 py-3 text-right font-mono text-xs font-semibold">{l.cost}</td>
                      <td className="px-3 py-3 text-right">
                        <Badge variant="outline" className={l.status === "success" ? "border-success/30 bg-success/10 text-success" : "border-destructive/30 bg-destructive/10 text-destructive"}>
                          {l.status === "success" ? "成功" : "失败"}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </PageSection>
      </div>
    </>
  );
}
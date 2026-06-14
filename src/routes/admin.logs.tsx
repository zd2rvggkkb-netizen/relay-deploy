import { createFileRoute } from "@tanstack/react-router";
import { Search, Download } from "lucide-react";
import { TopBar } from "@/components/layout/top-bar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { callLogs } from "@/lib/mock-data";

export const Route = createFileRoute("/admin/logs")({
  head: () => ({ meta: [{ title: "调用日志 — Relay Admin" }] }),
  component: LogsPage,
});

function LogsPage() {
  return (
    <>
      <TopBar title="全局调用日志" description="所有用户、所有渠道的调用记录" actions={
        <Button variant="outline" size="sm"><Download className="mr-1.5 h-4 w-4" /> 导出</Button>
      } />
      <div className="p-6 space-y-6">
        <div className="glass rounded-2xl p-4 flex flex-wrap gap-2">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="搜索用户 / 模型 / token..." className="pl-9 bg-surface" />
          </div>
          <Select defaultValue="all"><SelectTrigger className="w-36 bg-surface"><SelectValue /></SelectTrigger><SelectContent>
            <SelectItem value="all">全部渠道</SelectItem><SelectItem value="wb">WorkBuddy</SelectItem><SelectItem value="oa">OpenAI</SelectItem>
          </SelectContent></Select>
          <Select defaultValue="all"><SelectTrigger className="w-32 bg-surface"><SelectValue /></SelectTrigger><SelectContent>
            <SelectItem value="all">全部状态</SelectItem><SelectItem value="ok">成功</SelectItem><SelectItem value="fail">失败</SelectItem>
          </SelectContent></Select>
          <Select defaultValue="7d"><SelectTrigger className="w-32 bg-surface"><SelectValue /></SelectTrigger><SelectContent>
            <SelectItem value="1d">今天</SelectItem><SelectItem value="7d">7 天</SelectItem><SelectItem value="30d">30 天</SelectItem>
          </SelectContent></Select>
        </div>

        <div className="glass overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-border bg-surface/50 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-3 py-3 text-left font-medium">时间</th>
                  <th className="px-3 py-3 text-left font-medium">用户</th>
                  <th className="px-3 py-3 text-left font-medium">令牌</th>
                  <th className="px-3 py-3 text-left font-medium">模型</th>
                  <th className="px-3 py-3 text-left font-medium">上游渠道</th>
                  <th className="px-3 py-3 text-right font-medium">输入/输出</th>
                  <th className="px-3 py-3 text-right font-medium">耗时</th>
                  <th className="px-3 py-3 text-right font-medium">积分</th>
                  <th className="px-3 py-3 text-right font-medium">状态</th>
                </tr>
              </thead>
              <tbody>
                {[...callLogs, ...callLogs].map((l, i) => (
                  <tr key={i} className="border-b border-border/50 last:border-0 hover:bg-surface/30">
                    <td className="px-3 py-3 font-mono text-xs text-muted-foreground whitespace-nowrap">{l.time}</td>
                    <td className="px-3 py-3 text-xs whitespace-nowrap">{l.user}</td>
                    <td className="px-3 py-3"><code className="text-xs">{l.token.slice(0, 14)}</code></td>
                    <td className="px-3 py-3"><Badge variant="outline" className="bg-surface font-mono text-[10px]">{l.model}</Badge></td>
                    <td className="px-3 py-3 text-xs whitespace-nowrap">{l.channel}</td>
                    <td className="px-3 py-3 text-right font-mono text-xs">{l.promptTokens}/{l.completionTokens}</td>
                    <td className="px-3 py-3 text-right font-mono text-xs text-muted-foreground">{l.latency}ms</td>
                    <td className="px-3 py-3 text-right font-mono text-xs font-semibold">{l.cost}</td>
                    <td className="px-3 py-3 text-right">
                      <Badge variant="outline" className={l.status === "success" ? "border-success/30 bg-success/10 text-success" : "border-destructive/30 bg-destructive/10 text-destructive"}>
                        {l.status === "success" ? "✓" : "✗"}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
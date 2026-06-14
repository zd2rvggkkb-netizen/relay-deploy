import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Copy, Eye, EyeOff, Trash2, RefreshCw, KeyRound } from "lucide-react";
import { TopBar } from "@/components/layout/top-bar";
import { PageSection } from "@/components/layout/page-section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { tokens, formatNumber, formatCredits } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/app/tokens")({
  head: () => ({ meta: [{ title: "API 令牌 — Relay Console" }] }),
  component: TokensPage,
});

function TokensPage() {
  const [reveal, setReveal] = useState<Record<string, boolean>>({});

  return (
    <>
      <TopBar title="API 令牌" description="管理你的 sk-key, 单 Key 独立配额与权限" actions={
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-glow hover:opacity-90"><Plus className="mr-1 h-4 w-4" /> 创建令牌</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>创建新 API 令牌</DialogTitle>
              <DialogDescription>令牌只在创建时显示一次，请妥善保管</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div className="space-y-2"><Label>令牌名称</Label><Input placeholder="如：Cursor IDE" /></div>
              <div className="space-y-2"><Label>配额 (积分)</Label><Input placeholder="0 = 无限" defaultValue="500000" /></div>
              <div className="space-y-2">
                <Label>过期时间</Label>
                <Select defaultValue="never">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="never">永不过期</SelectItem>
                    <SelectItem value="7d">7 天后</SelectItem>
                    <SelectItem value="30d">30 天后</SelectItem>
                    <SelectItem value="90d">90 天后</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2"><Label>允许的模型 <span className="text-muted-foreground text-xs">(留空 = 全部)</span></Label><Input placeholder="如 gpt-4o, claude-3.5-sonnet" /></div>
            </div>
            <DialogFooter>
              <Button onClick={() => toast.success("令牌已创建：sk-rly-new-XXXX...XXXX")} className="bg-gradient-to-br from-primary to-accent text-primary-foreground">确认创建</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      } />

      <div className="p-6 space-y-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="glass rounded-2xl p-5">
            <div className="text-xs uppercase text-muted-foreground">活跃令牌</div>
            <div className="mt-2 font-display text-3xl font-bold">{tokens.filter(t => t.status === "active").length}</div>
          </div>
          <div className="glass rounded-2xl p-5">
            <div className="text-xs uppercase text-muted-foreground">总配额</div>
            <div className="mt-2 font-display text-3xl font-bold">{formatCredits(tokens.reduce((s, t) => s + t.quota, 0))}</div>
          </div>
          <div className="glass rounded-2xl p-5">
            <div className="text-xs uppercase text-muted-foreground">总消耗</div>
            <div className="mt-2 font-display text-3xl font-bold text-gradient">{formatCredits(tokens.reduce((s, t) => s + t.used, 0))}</div>
          </div>
        </div>

        <PageSection title="令牌列表">
          <div className="glass overflow-hidden rounded-2xl">
            <table className="w-full text-sm">
              <thead className="border-b border-border bg-surface/50 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 text-left font-medium">名称</th>
                  <th className="px-5 py-3 text-left font-medium">Key</th>
                  <th className="px-5 py-3 text-left font-medium">使用情况</th>
                  <th className="px-5 py-3 text-left font-medium">过期</th>
                  <th className="px-5 py-3 text-left font-medium">状态</th>
                  <th className="px-5 py-3 text-right font-medium">操作</th>
                </tr>
              </thead>
              <tbody>
                {tokens.map((t) => {
                  const pct = (t.used / t.quota) * 100;
                  return (
                    <tr key={t.id} className="border-b border-border/50 last:border-0 hover:bg-surface/30">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2"><KeyRound className="h-4 w-4 text-muted-foreground" /><span className="font-medium">{t.name}</span></div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <code className="font-mono text-xs text-muted-foreground">{reveal[t.id] ? t.key.replace("...", "AbCd1234EfGh5678") : t.key}</code>
                          <Button size="icon" variant="ghost" className="h-6 w-6" onClick={() => setReveal(r => ({ ...r, [t.id]: !r[t.id] }))}>
                            {reveal[t.id] ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                          </Button>
                          <Button size="icon" variant="ghost" className="h-6 w-6" onClick={() => { navigator.clipboard.writeText(t.key); toast.success("已复制"); }}>
                            <Copy className="h-3 w-3" />
                          </Button>
                        </div>
                      </td>
                      <td className="px-5 py-4 min-w-[180px]">
                        <div className="flex items-center justify-between text-xs">
                          <span>{formatNumber(t.used)} / {formatNumber(t.quota)}</span>
                          <span className="font-mono text-muted-foreground">{pct.toFixed(0)}%</span>
                        </div>
                        <Progress value={pct} className="mt-1 h-1.5" />
                      </td>
                      <td className="px-5 py-4 text-xs text-muted-foreground">{t.expires}</td>
                      <td className="px-5 py-4">
                        <Badge variant="outline" className={t.status === "active" ? "border-success/30 bg-success/10 text-success" : "border-muted-foreground/30 bg-muted text-muted-foreground"}>
                          {t.status === "active" ? "活跃" : "已禁用"}
                        </Badge>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <Button size="icon" variant="ghost" className="h-7 w-7"><RefreshCw className="h-3.5 w-3.5" /></Button>
                        <Button size="icon" variant="ghost" className="h-7 w-7 text-destructive hover:text-destructive"><Trash2 className="h-3.5 w-3.5" /></Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </PageSection>
      </div>
    </>
  );
}
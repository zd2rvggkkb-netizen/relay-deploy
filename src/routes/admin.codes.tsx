import { createFileRoute } from "@tanstack/react-router";
import { Plus, Download, Copy } from "lucide-react";
import { TopBar } from "@/components/layout/top-bar";
import { PageSection } from "@/components/layout/page-section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { redemptionCodes, formatCredits } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/codes")({
  head: () => ({ meta: [{ title: "兑换码 — Relay Admin" }] }),
  component: CodesPage,
});

function CodesPage() {
  return (
    <>
      <TopBar title="兑换码" description="批量生成、导出、查询兑换码" actions={
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-glow hover:opacity-90"><Plus className="mr-1 h-4 w-4" /> 生成兑换码</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>批量生成兑换码</DialogTitle>
              <DialogDescription>生成后可导出 CSV 发放给用户</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2"><Label>面值 (积分)</Label><Input type="number" defaultValue="500000" /></div>
                <div className="space-y-2"><Label>数量</Label><Input type="number" defaultValue="50" /></div>
              </div>
              <div className="space-y-2"><Label>批次标签</Label><Input placeholder="如：12月推广活动" /></div>
              <div className="space-y-2"><Label>有效期 (天)</Label><Input type="number" defaultValue="90" placeholder="0 = 永久有效" /></div>
            </div>
            <DialogFooter>
              <Button onClick={() => toast.success("已生成 50 张兑换码，可导出查看")} className="bg-gradient-to-br from-primary to-accent text-primary-foreground">立即生成</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      } />
      <div className="p-6 space-y-6">
        <div className="grid gap-4 sm:grid-cols-4">
          <div className="glass rounded-2xl p-5"><div className="text-xs uppercase text-muted-foreground">总数</div><div className="mt-2 font-display text-3xl font-bold">{redemptionCodes.length}</div></div>
          <div className="glass rounded-2xl p-5"><div className="text-xs uppercase text-muted-foreground">可用</div><div className="mt-2 font-display text-3xl font-bold text-success">{redemptionCodes.filter(c => c.status === "available").length}</div></div>
          <div className="glass rounded-2xl p-5"><div className="text-xs uppercase text-muted-foreground">已使用</div><div className="mt-2 font-display text-3xl font-bold">{redemptionCodes.filter(c => c.status === "used").length}</div></div>
          <div className="glass rounded-2xl p-5"><div className="text-xs uppercase text-muted-foreground">总价值</div><div className="mt-2 font-display text-3xl font-bold text-gradient">{formatCredits(redemptionCodes.reduce((s, c) => s + c.value, 0))}</div></div>
        </div>

        <PageSection title="兑换码列表" action={<Button variant="outline" size="sm"><Download className="mr-1.5 h-4 w-4" /> 导出 CSV</Button>}>
          <div className="glass overflow-hidden rounded-2xl">
            <table className="w-full text-sm">
              <thead className="border-b border-border bg-surface/50 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 text-left font-medium">兑换码</th>
                  <th className="px-5 py-3 text-left font-medium">批次</th>
                  <th className="px-5 py-3 text-right font-medium">面值</th>
                  <th className="px-5 py-3 text-left font-medium">状态</th>
                  <th className="px-5 py-3 text-left font-medium">使用者</th>
                  <th className="px-5 py-3 text-left font-medium">创建时间</th>
                  <th className="px-5 py-3 text-right font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {redemptionCodes.map((c) => (
                  <tr key={c.id} className="border-b border-border/50 last:border-0 hover:bg-surface/30">
                    <td className="px-5 py-3"><code className="font-mono text-sm text-primary">{c.code}</code></td>
                    <td className="px-5 py-3"><Badge variant="outline" className="bg-surface text-xs">{c.batch}</Badge></td>
                    <td className="px-5 py-3 text-right font-mono font-semibold">{formatCredits(c.value)}</td>
                    <td className="px-5 py-3">
                      <Badge variant="outline" className={c.status === "available" ? "border-success/30 bg-success/10 text-success" : "bg-surface text-muted-foreground"}>
                        {c.status === "available" ? "可用" : "已使用"}
                      </Badge>
                    </td>
                    <td className="px-5 py-3 text-xs text-muted-foreground">{c.redeemedBy || "—"}</td>
                    <td className="px-5 py-3 text-xs text-muted-foreground">{c.created}</td>
                    <td className="px-5 py-3 text-right">
                      <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => { navigator.clipboard.writeText(c.code); toast.success("已复制"); }}>
                        <Copy className="h-3.5 w-3.5" />
                      </Button>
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
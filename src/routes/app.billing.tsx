import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Coins, Gift, Sparkles, CreditCard, Check } from "lucide-react";
import { TopBar } from "@/components/layout/top-bar";
import { PageSection } from "@/components/layout/page-section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { formatCredits } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/app/billing")({
  head: () => ({ meta: [{ title: "充值 — Relay Console" }] }),
  component: BillingPage,
});

const packs = [
  { id: 1, name: "体验包", value: 100_000, price: 19, tag: null },
  { id: 2, name: "标准包", value: 500_000, price: 79, tag: "推荐" },
  { id: 3, name: "专业包", value: 2_000_000, price: 299, tag: "划算" },
  { id: 4, name: "企业包", value: 10_000_000, price: 1299, tag: null },
];

function BillingPage() {
  const [selected, setSelected] = useState(2);
  const [code, setCode] = useState("");

  return (
    <>
      <TopBar title="充值 / 兑换" description="为账户加值，畅享所有模型" />
      <div className="p-6 space-y-6">
        <div className="glass relative overflow-hidden rounded-3xl p-8">
          <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-gradient-to-br from-primary/30 to-accent/20 blur-3xl" />
          <div className="relative">
            <div className="text-xs font-semibold uppercase tracking-wider text-primary">当前余额</div>
            <div className="mt-2 font-display text-5xl font-bold text-gradient">{formatCredits(1_280_500)}</div>
            <div className="mt-1 text-sm text-muted-foreground">积分 · 约可调用 256 万 gpt-4o tokens</div>
          </div>
        </div>

        <PageSection title="充值套餐" description="选择套餐立即到账">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {packs.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelected(p.id)}
                className={cn(
                  "glass relative overflow-hidden rounded-2xl p-6 text-left transition-all hover:-translate-y-1",
                  selected === p.id ? "border-primary ring-glow" : "hover:border-primary/40"
                )}
              >
                {p.tag && <Badge className="absolute right-4 top-4 bg-gradient-to-br from-primary to-accent text-primary-foreground">{p.tag}</Badge>}
                <Coins className="h-6 w-6 text-primary" />
                <div className="mt-4 font-display text-lg font-semibold">{p.name}</div>
                <div className="mt-2 font-display text-3xl font-bold">¥{p.price}</div>
                <div className="mt-1 text-sm text-muted-foreground">{formatCredits(p.value)} 积分</div>
                {selected === p.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent" />
                )}
              </button>
            ))}
          </div>

          <div className="glass mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
            <div className="flex items-center gap-3">
              <CreditCard className="h-5 w-5 text-primary" />
              <div>
                <div className="text-sm font-medium">支付方式</div>
                <div className="text-xs text-muted-foreground">支持微信 / 支付宝 / USDT</div>
              </div>
            </div>
            <Button onClick={() => toast.success("跳转到支付页面")} className="bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-glow hover:opacity-90">
              立即充值 ¥{packs.find(p => p.id === selected)?.price}
            </Button>
          </div>
        </PageSection>

        <PageSection title="兑换码" description="输入管理员发放的兑换码">
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center gap-3">
              <Gift className="h-5 w-5 text-accent" />
              <span className="text-sm font-medium">兑换码兑换</span>
            </div>
            <div className="mt-4 flex gap-2">
              <Input placeholder="RELAY-XXXX-XXXX-XXXX" value={code} onChange={(e) => setCode(e.target.value)} className="font-mono bg-surface" />
              <Button onClick={() => { toast.success("兑换成功，已增加 500,000 积分"); setCode(""); }} disabled={!code} className="bg-gradient-to-br from-primary to-accent text-primary-foreground">
                <Sparkles className="mr-1 h-4 w-4" /> 兑换
              </Button>
            </div>
            <div className="mt-4 grid gap-2 text-xs text-muted-foreground">
              <div className="flex items-start gap-2"><Check className="mt-0.5 h-3.5 w-3.5 text-success shrink-0" /> 兑换后积分立即到账，可叠加充值</div>
              <div className="flex items-start gap-2"><Check className="mt-0.5 h-3.5 w-3.5 text-success shrink-0" /> 兑换码一次性使用，请妥善保管</div>
            </div>
          </div>
        </PageSection>

        <PageSection title="账单记录">
          <div className="glass overflow-hidden rounded-2xl">
            <table className="w-full text-sm">
              <thead className="border-b border-border bg-surface/50 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 text-left font-medium">时间</th>
                  <th className="px-5 py-3 text-left font-medium">类型</th>
                  <th className="px-5 py-3 text-left font-medium">说明</th>
                  <th className="px-5 py-3 text-right font-medium">变动</th>
                  <th className="px-5 py-3 text-right font-medium">余额</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { time: "2025-11-14 10:32", type: "充值", desc: "标准包 ¥79", change: "+500,000", balance: "1,280,500" },
                  { time: "2025-11-12 16:08", type: "消耗", desc: "API 调用 · gpt-4o", change: "-12,400", balance: "780,500" },
                  { time: "2025-11-10 09:15", type: "兑换", desc: "兑换码 RELAY-PRO-XXXX", change: "+500,000", balance: "792,900" },
                  { time: "2025-11-08 14:22", type: "消耗", desc: "API 调用 · claude-3.5", change: "-8,200", balance: "292,900" },
                ].map((r, i) => (
                  <tr key={i} className="border-b border-border/50 last:border-0">
                    <td className="px-5 py-3 text-xs text-muted-foreground">{r.time}</td>
                    <td className="px-5 py-3"><Badge variant="outline" className="bg-surface text-xs">{r.type}</Badge></td>
                    <td className="px-5 py-3 text-sm">{r.desc}</td>
                    <td className={cn("px-5 py-3 text-right font-mono text-sm font-semibold", r.change.startsWith("+") ? "text-success" : "text-destructive")}>{r.change}</td>
                    <td className="px-5 py-3 text-right font-mono text-sm text-muted-foreground">{r.balance}</td>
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
import { createFileRoute } from "@tanstack/react-router";
import { Plus, Cpu } from "lucide-react";
import { TopBar } from "@/components/layout/top-bar";
import { PageSection } from "@/components/layout/page-section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { supportedModels } from "@/lib/mock-data";

export const Route = createFileRoute("/admin/models")({
  head: () => ({ meta: [{ title: "模型与倍率 — Relay Admin" }] }),
  component: ModelsPage,
});

function ModelsPage() {
  return (
    <>
      <TopBar title="模型与倍率" description="配置模型计费倍率，启用/禁用模型" actions={
        <Button className="bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-glow hover:opacity-90"><Plus className="mr-1 h-4 w-4" /> 新增模型</Button>
      } />
      <div className="p-6 space-y-6">
        <div className="glass rounded-2xl p-5 grid sm:grid-cols-3 gap-4">
          <div>
            <div className="text-xs uppercase text-muted-foreground">积分基准</div>
            <div className="mt-1 flex items-baseline gap-2"><span className="font-display text-2xl font-bold">500</span><span className="text-xs text-muted-foreground">积分 / 1K tokens (倍率 1.0)</span></div>
          </div>
          <div>
            <div className="text-xs uppercase text-muted-foreground">默认输入倍率</div>
            <Input defaultValue="1.0" className="mt-1 bg-surface font-mono" />
          </div>
          <div>
            <div className="text-xs uppercase text-muted-foreground">默认输出倍率</div>
            <Input defaultValue="2.0" className="mt-1 bg-surface font-mono" />
          </div>
        </div>

        <PageSection title="模型配置" description="倍率越高消耗积分越多，建议参考上游官方定价">
          <div className="glass overflow-hidden rounded-2xl">
            <table className="w-full text-sm">
              <thead className="border-b border-border bg-surface/50 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 text-left font-medium">模型 ID</th>
                  <th className="px-5 py-3 text-left font-medium">归属渠道</th>
                  <th className="px-5 py-3 text-right font-medium">上下文</th>
                  <th className="px-5 py-3 text-right font-medium">输入倍率</th>
                  <th className="px-5 py-3 text-right font-medium">输出倍率</th>
                  <th className="px-5 py-3 text-center font-medium">启用</th>
                </tr>
              </thead>
              <tbody>
                {supportedModels.map((m) => (
                  <tr key={m.name} className="border-b border-border/50 last:border-0 hover:bg-surface/30">
                    <td className="px-5 py-3"><div className="flex items-center gap-2"><Cpu className="h-4 w-4 text-primary" /><code className="font-mono text-sm">{m.name}</code></div></td>
                    <td className="px-5 py-3"><Badge variant="outline" className="bg-surface text-xs">{m.channel}</Badge></td>
                    <td className="px-5 py-3 text-right font-mono text-xs text-muted-foreground">{m.ctx}</td>
                    <td className="px-5 py-3 text-right"><Input defaultValue={m.inputRate.toString()} className="w-20 ml-auto bg-surface font-mono text-right text-sm h-8" /></td>
                    <td className="px-5 py-3 text-right"><Input defaultValue={m.outputRate.toString()} className="w-20 ml-auto bg-surface font-mono text-right text-sm h-8" /></td>
                    <td className="px-5 py-3 text-center"><Switch defaultChecked={m.enabled} /></td>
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
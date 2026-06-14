import { createFileRoute } from "@tanstack/react-router";
import { Copy, Code2, Terminal, Globe } from "lucide-react";
import { TopBar } from "@/components/layout/top-bar";
import { PageSection } from "@/components/layout/page-section";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { supportedModels } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/app/docs")({
  head: () => ({ meta: [{ title: "接入文档 — Relay Console" }] }),
  component: DocsPage,
});

const examples = {
  curl: `curl https://your-domain.com/v1/chat/completions \\
  -H "Authorization: Bearer sk-rly-prod-7Hk9...x4mZ" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "gpt-4o",
    "messages": [{"role": "user", "content": "你好"}],
    "stream": true
  }'`,
  python: `from openai import OpenAI

client = OpenAI(
    api_key="sk-rly-prod-7Hk9...x4mZ",
    base_url="https://your-domain.com/v1"
)

resp = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "你好"}]
)
print(resp.choices[0].message.content)`,
  node: `import OpenAI from "openai";

const client = new OpenAI({
  apiKey: "sk-rly-prod-7Hk9...x4mZ",
  baseURL: "https://your-domain.com/v1",
});

const resp = await client.chat.completions.create({
  model: "gpt-4o",
  messages: [{ role: "user", content: "你好" }],
});
console.log(resp.choices[0].message.content);`,
};

function DocsPage() {
  return (
    <>
      <TopBar title="接入文档" description="3 分钟接入任意 OpenAI 兼容客户端" />
      <div className="p-6 space-y-6 max-w-5xl">
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center gap-2 text-primary"><Globe className="h-5 w-5" /><span className="font-semibold">基础配置</span></div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <ConfigItem label="Base URL" value="https://your-domain.com/v1" />
            <ConfigItem label="API Key" value="sk-rly-prod-7Hk9...x4mZ" />
          </div>
        </div>

        <PageSection title="代码示例">
          <Tabs defaultValue="curl">
            <TabsList className="bg-surface">
              <TabsTrigger value="curl"><Terminal className="mr-1.5 h-3.5 w-3.5" /> cURL</TabsTrigger>
              <TabsTrigger value="python"><Code2 className="mr-1.5 h-3.5 w-3.5" /> Python</TabsTrigger>
              <TabsTrigger value="node"><Code2 className="mr-1.5 h-3.5 w-3.5" /> Node.js</TabsTrigger>
            </TabsList>
            {Object.entries(examples).map(([k, v]) => (
              <TabsContent key={k} value={k}>
                <div className="relative glass rounded-2xl">
                  <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-foreground"><code>{v}</code></pre>
                  <Button size="sm" variant="outline" className="absolute right-3 top-3" onClick={() => { navigator.clipboard.writeText(v); toast.success("代码已复制"); }}>
                    <Copy className="mr-1 h-3 w-3" /> 复制
                  </Button>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </PageSection>

        <PageSection title="支持的模型" description="所有模型均可直接调用，按倍率计费">
          <div className="glass overflow-hidden rounded-2xl">
            <table className="w-full text-sm">
              <thead className="border-b border-border bg-surface/50 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 text-left font-medium">模型 ID</th>
                  <th className="px-5 py-3 text-left font-medium">渠道</th>
                  <th className="px-5 py-3 text-right font-medium">输入价 (¥/M tokens)</th>
                  <th className="px-5 py-3 text-right font-medium">输出价</th>
                  <th className="px-5 py-3 text-right font-medium">上下文</th>
                </tr>
              </thead>
              <tbody>
                {supportedModels.map((m) => (
                  <tr key={m.name} className="border-b border-border/50 last:border-0">
                    <td className="px-5 py-3"><code className="font-mono text-sm">{m.name}</code></td>
                    <td className="px-5 py-3"><Badge variant="outline" className="bg-surface text-xs">{m.channel}</Badge></td>
                    <td className="px-5 py-3 text-right font-mono text-sm">{m.inputRate}</td>
                    <td className="px-5 py-3 text-right font-mono text-sm">{m.outputRate}</td>
                    <td className="px-5 py-3 text-right font-mono text-xs text-muted-foreground">{m.ctx}</td>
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

function ConfigItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <div className="text-xs uppercase text-muted-foreground">{label}</div>
      <div className="mt-1 flex items-center justify-between gap-2">
        <code className="font-mono text-sm text-primary truncate">{value}</code>
        <Button size="icon" variant="ghost" className="h-6 w-6 shrink-0" onClick={() => { navigator.clipboard.writeText(value); toast.success("已复制"); }}>
          <Copy className="h-3 w-3" />
        </Button>
      </div>
    </div>
  );
}
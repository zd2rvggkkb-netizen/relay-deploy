import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Send, Sparkles, RotateCcw } from "lucide-react";
import { TopBar } from "@/components/layout/top-bar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { supportedModels } from "@/lib/mock-data";

export const Route = createFileRoute("/app/playground")({
  head: () => ({ meta: [{ title: "在线测试 — Relay Console" }] }),
  component: PlaygroundPage,
});

function PlaygroundPage() {
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string }[]>([
    { role: "assistant", content: "你好！我是 Relay 接入的 AI 助手。在左侧选择模型和参数，然后开始对话即可。所有调用会实时扣除你的积分。" },
  ]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    setMessages((m) => [...m, { role: "user", content: input }, { role: "assistant", content: "这是模型的回复演示。实际调用接通 new-api 后会返回真实 AI 响应。" }]);
    setInput("");
  };

  return (
    <>
      <TopBar title="在线测试" description="无需写代码即可调用任意模型" actions={
        <Button variant="outline" size="sm" onClick={() => setMessages(messages.slice(0, 1))}><RotateCcw className="mr-1.5 h-4 w-4" /> 重置对话</Button>
      } />
      <div className="p-6 grid gap-6 lg:grid-cols-[280px_1fr]">
        {/* Params */}
        <aside className="glass rounded-2xl p-5 h-fit lg:sticky lg:top-20 space-y-5">
          <div>
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">模型</Label>
            <Select defaultValue="gpt-4o">
              <SelectTrigger className="mt-2 bg-surface"><SelectValue /></SelectTrigger>
              <SelectContent>
                {supportedModels.map((m) => (
                  <SelectItem key={m.name} value={m.name}>
                    <span className="flex items-center gap-2"><Sparkles className="h-3 w-3 text-primary" />{m.name}</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <div className="flex items-center justify-between"><Label className="text-xs uppercase tracking-wider text-muted-foreground">Temperature</Label><span className="font-mono text-xs">0.7</span></div>
            <Slider defaultValue={[0.7]} max={2} step={0.1} className="mt-3" />
          </div>
          <div>
            <div className="flex items-center justify-between"><Label className="text-xs uppercase tracking-wider text-muted-foreground">Max Tokens</Label><span className="font-mono text-xs">2048</span></div>
            <Slider defaultValue={[2048]} max={8192} step={128} className="mt-3" />
          </div>
          <div>
            <Label className="text-xs uppercase tracking-wider text-muted-foreground mb-2 block">系统提示</Label>
            <Textarea placeholder="你是一个有帮助的助手..." className="bg-surface min-h-[100px] text-xs" />
          </div>
          <div className="rounded-xl border border-border bg-surface p-3 text-xs">
            <div className="text-muted-foreground">本次预估消耗</div>
            <div className="mt-1 font-mono text-base font-semibold text-primary">~ 250 积分</div>
          </div>
        </aside>

        {/* Chat */}
        <div className="flex flex-col glass rounded-2xl h-[calc(100vh-180px)]">
          <div className="flex-1 overflow-y-auto p-6 space-y-5">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-3 ${m.role === "user" ? "justify-end" : ""}`}>
                {m.role === "assistant" && (
                  <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent">
                    <Sparkles className="h-4 w-4 text-primary-foreground" />
                  </div>
                )}
                <div className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${m.role === "user" ? "bg-primary text-primary-foreground" : "bg-surface border border-border"}`}>
                  {m.content}
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-border p-4">
            <div className="flex gap-2">
              <Textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="输入消息... (Enter 发送, Shift+Enter 换行)" className="bg-surface min-h-[60px]"
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} />
              <Button onClick={send} className="self-end bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-glow hover:opacity-90">
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
              <Badge variant="outline" className="bg-surface text-[10px]">流式输出</Badge>
              <Badge variant="outline" className="bg-surface text-[10px]">已启用上下文</Badge>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
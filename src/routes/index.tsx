import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Zap, Shield, Gauge, Coins, Network, Sparkles, Check, BarChart3, KeyRound, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/brand-mark";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Relay — 一站式 AI 模型中转控制台" },
      { name: "description", content: "统一接入 OpenAI、Claude、Gemini、WorkBuddy 等主流大模型，自动负载均衡，按 Token 计费，5 分钟搭建你的 AI API 服务。" },
      { property: "og:title", content: "Relay — 一站式 AI 模型中转控制台" },
      { property: "og:description", content: "统一接入主流大模型，按 Token 计费，企业级管理后台。" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="aurora-bg min-h-screen">
      {/* Nav */}
      <header className="sticky top-0 z-30 border-b border-border/50 bg-background/60 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent ring-glow">
              <BrandMark />
            </div>
            <div className="font-display text-lg font-bold tracking-tight">Relay</div>
            <span className="rounded-md border border-primary/30 bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium uppercase text-primary">Console</span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            <a href="#features" className="hover:text-foreground">功能</a>
            <a href="#models" className="hover:text-foreground">支持模型</a>
            <a href="#pricing" className="hover:text-foreground">定价</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link to="/auth">登录</Link>
            </Button>
            <Button asChild size="sm" className="bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-glow hover:opacity-90">
              <Link to="/app">进入控制台</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 text-center">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted-foreground">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75"></span>
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success"></span>
          </span>
          v2.0 · 已支持 WorkBuddy 官方 Key 接入
        </div>
        <h1 className="mx-auto mt-6 max-w-4xl font-display text-5xl font-bold leading-tight tracking-tighter sm:text-7xl">
          一站式 <span className="text-gradient">AI 模型中转</span><br />控制台
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          统一接入 OpenAI、Claude、Gemini、WorkBuddy 等主流大模型，自动 Key 池轮询、按 Token 计费、企业级管理后台。
          5 分钟搭建你自己的 AI API 服务。
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg" className="bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-glow hover:opacity-90">
            <Link to="/app">免费开始 <ArrowRight className="ml-1.5 h-4 w-4" /></Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-border-strong">
            <a href="#features">了解功能</a>
          </Button>
        </div>

        {/* Live stats bar */}
        <div className="glass mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl sm:grid-cols-4">
          {[
            { label: "支持模型", value: "120+" },
            { label: "在线用户", value: "2.8K" },
            { label: "今日调用", value: "184K" },
            { label: "可用率", value: "99.9%" },
          ].map((s) => (
            <div key={s.label} className="bg-surface/50 px-6 py-5 text-center">
              <div className="font-display text-2xl font-bold text-gradient">{s.value}</div>
              <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-xs font-semibold uppercase tracking-wider text-primary">核心能力</div>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight">为团队和开发者打造</h2>
          <p className="mt-3 text-muted-foreground">从个人开发到企业部署，全场景覆盖</p>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Network, title: "多上游 Key 池", desc: "WorkBuddy / OpenAI / Claude 任意混搭，按权重自动负载均衡，失败自动重试，单 Key 失效不影响整体服务。", accent: "primary" },
            { icon: Coins, title: "按 Token 精确计费", desc: "输入 / 输出 / 缓存命中分别计费，模型倍率独立配置，支持充值码、邀请奖励、企业月结。", accent: "accent" },
            { icon: KeyRound, title: "子 API Key 管理", desc: "每个用户可创建多个 sk-key，单 Key 独立配额、过期时间、IP 白名单、模型黑名单。", accent: "success" },
            { icon: BarChart3, title: "实时调用监控", desc: "毫秒级日志、调用瀑布流、Token 消耗曲线、模型分布饼图，问题一目了然。", accent: "warning" },
            { icon: Shield, title: "企业级安全", desc: "RSA 加密存储上游 Key、操作审计日志、IP 黑白名单、限流、防滥用规则引擎。", accent: "primary" },
            { icon: Gauge, title: "流式响应优化", desc: "原生 SSE 透传，无缓冲延迟。8H8G 服务器轻松承载 1000+ 并发，10万级日活。", accent: "accent" },
          ].map((f) => (
            <div key={f.title} className="glass group rounded-2xl p-6 transition-all hover:-translate-y-1 hover:border-primary/40">
              <div className={`mb-4 grid h-11 w-11 place-items-center rounded-xl border border-border bg-gradient-to-br ${f.accent === "primary" ? "from-primary/20 to-primary/0 text-primary" : f.accent === "accent" ? "from-accent/20 to-accent/0 text-accent" : f.accent === "success" ? "from-success/20 to-success/0 text-success" : "from-warning/20 to-warning/0 text-warning"}`}>
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Models */}
      <section id="models" className="mx-auto max-w-7xl px-6 py-20">
        <div className="glass rounded-3xl p-10 sm:p-14">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-primary">120+ 模型</div>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight">一个接口，<br/>调用所有大模型</h2>
              <p className="mt-4 text-muted-foreground">OpenAI 兼容协议，无需修改一行代码即可切换上游。客户端继续用熟悉的 OpenAI SDK，背后由 Relay 智能分发到最佳渠道。</p>
              <div className="mt-6 space-y-2">
                {["OpenAI · GPT-4o / o1 / o3-mini", "Anthropic · Claude 3.5 Sonnet / Opus", "Google · Gemini 1.5 / 2.0 Pro", "DeepSeek · V3 / R1", "Moonshot · Kimi · 智谱 GLM-4"].map((m) => (
                  <div key={m} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-success" /> <span>{m}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative grid grid-cols-3 gap-3">
              {["GPT-4o", "Claude 3.5", "Gemini 2.0", "o1-preview", "DeepSeek V3", "GLM-4", "Kimi K2", "Llama 3.3", "Qwen 2.5"].map((m, i) => (
                <div key={m} className="glass flex h-24 flex-col items-center justify-center rounded-2xl p-3 text-center transition-all hover:border-primary/40 hover:ring-glow"
                  style={{ animationDelay: `${i * 80}ms` }}>
                  <Sparkles className="h-4 w-4 text-primary" />
                  <div className="mt-2 text-xs font-medium">{m}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24 text-center">
        <div className="glass mx-auto max-w-3xl rounded-3xl p-12 ring-glow">
          <Zap className="mx-auto h-10 w-10 text-primary" fill="currentColor" />
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight">5 分钟开始你的 AI 服务</h2>
          <p className="mt-3 text-muted-foreground">Docker 一键部署，自带 8H8G 服务器调优配置</p>
          <Button asChild size="lg" className="mt-8 bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-glow hover:opacity-90">
            <Link to="/app">立刻进入控制台 <ArrowRight className="ml-1.5 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © 2026 Relay Console · 基于 new-api 内核构建
      </footer>
    </div>
  );
}

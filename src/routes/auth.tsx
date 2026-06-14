import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Lock, ArrowRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { BrandMark } from "@/components/brand-mark";
import { toast } from "sonner";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "登录 — Relay Console" }, { name: "description", content: "登录或注册 Relay AI 中转控制台" }] }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      toast.success("登录成功，正在进入控制台...");
      navigate({ to: "/app" });
    }, 600);
  };

  return (
    <div className="aurora-bg flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-md">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2.5">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent ring-glow">
            <BrandMark size={20} />
          </div>
          <div className="font-display text-xl font-bold tracking-tight">Relay Console</div>
        </Link>

        <div className="glass rounded-3xl p-8">
          <Tabs defaultValue="login">
            <TabsList className="grid w-full grid-cols-2 bg-surface">
              <TabsTrigger value="login">登录</TabsTrigger>
              <TabsTrigger value="register">注册</TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="mt-6 space-y-4">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">邮箱</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input id="email" type="email" placeholder="you@example.com" defaultValue="demo@relay.ai" className="pl-9 bg-surface" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="pw">密码</Label>
                    <a href="#" className="text-xs text-primary hover:underline">忘记密码？</a>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input id="pw" type="password" placeholder="••••••••" defaultValue="demo1234" className="pl-9 bg-surface" required />
                  </div>
                </div>
                <Button type="submit" disabled={loading} className="w-full bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-glow hover:opacity-90">
                  {loading ? "登录中..." : <>登录 <ArrowRight className="ml-1 h-4 w-4" /></>}
                </Button>
              </form>

              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-border" /></div>
                <div className="relative flex justify-center text-xs"><span className="bg-card px-3 text-muted-foreground">或</span></div>
              </div>
              <Button variant="outline" className="w-full" type="button"><Github className="mr-2 h-4 w-4" /> GitHub 登录</Button>
            </TabsContent>

            <TabsContent value="register" className="mt-6 space-y-4">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2"><Label>邮箱</Label><Input type="email" placeholder="you@example.com" className="bg-surface" /></div>
                <div className="space-y-2"><Label>密码</Label><Input type="password" placeholder="至少 8 位" className="bg-surface" /></div>
                <div className="space-y-2"><Label>邀请码 <span className="text-muted-foreground text-xs">(可选)</span></Label><Input placeholder="RELAY-XXXX-XXXX" className="bg-surface" /></div>
                <Button type="submit" disabled={loading} className="w-full bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-glow hover:opacity-90">免费注册</Button>
              </form>
            </TabsContent>
          </Tabs>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          点击继续即代表同意 <a href="#" className="text-foreground hover:underline">服务条款</a> 与 <a href="#" className="text-foreground hover:underline">隐私政策</a>
        </p>
      </div>
    </div>
  );
}
import { createFileRoute, Outlet, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { LayoutDashboard, Network, Users, Ticket, ScrollText, Cpu, Settings, LogOut, Shield, Lock, Server } from "lucide-react";
import { SidebarShell } from "@/components/layout/sidebar-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const ADMIN_GATE_KEY = "relay_admin_gate";
const DEMO_PASSCODE = "relay-admin-2026"; // 演示用，生产环境走独立端口/子域 + 真实账号

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

function PasscodeGate({ onPass }: { onPass: () => void }) {
  const [pwd, setPwd] = useState("");
  return (
    <div className="aurora-bg flex min-h-screen items-center justify-center px-4">
      <div className="glass w-full max-w-md rounded-3xl p-8 ring-glow">
        <div className="mx-auto mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-primary to-accent shadow-glow">
          <Lock className="h-6 w-6 text-primary-foreground" />
        </div>
        <h1 className="text-center font-display text-2xl font-bold">受限区域</h1>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Relay 管理后台 · 仅限运维人员访问
        </p>
        <div className="mt-6 space-y-3">
          <Input
            type="password"
            placeholder="输入管理员访问口令"
            value={pwd}
            onChange={(e) => setPwd(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            className="h-11"
            autoFocus
          />
          <Button onClick={submit} className="h-11 w-full bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-glow hover:opacity-90">
            进入后台
          </Button>
        </div>
        <div className="mt-6 rounded-xl border border-border/60 bg-surface/40 p-3 text-xs text-muted-foreground">
          <div className="mb-1.5 flex items-center gap-1.5 font-medium text-foreground">
            <Server className="h-3.5 w-3.5 text-primary" /> 生产部署建议
          </div>
          独立子域 <code className="rounded bg-background px-1 font-mono text-primary">admin.your-domain.com</code> 或独立端口 <code className="rounded bg-background px-1 font-mono text-primary">:9001</code>，并配置 IP 白名单。详见 <code className="font-mono">deploy/nginx/admin.conf</code>
        </div>
        <div className="mt-3 text-center text-[10px] text-muted-foreground">
          演示口令：<code className="font-mono text-primary">{DEMO_PASSCODE}</code>
        </div>
      </div>
    </div>
  );

  function submit() {
    if (pwd === DEMO_PASSCODE) {
      sessionStorage.setItem(ADMIN_GATE_KEY, "1");
      onPass();
      toast.success("欢迎回来");
    } else {
      toast.error("口令错误");
    }
  }
}

function AdminLayout() {
  // 避免 SSR/客户端水合不匹配：首次渲染统一未解锁，挂载后再读 sessionStorage
  const [unlocked, setUnlocked] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
    if (sessionStorage.getItem(ADMIN_GATE_KEY) === "1") setUnlocked(true);
  }, []);
  if (!hydrated) return null;
  if (!unlocked) return <PasscodeGate onPass={() => setUnlocked(true)} />;
  return (
    <div className="flex min-h-screen w-full">
      <SidebarShell
        brand={{ title: "Relay Admin", subtitle: "管理后台", mark: <Shield className="text-primary-foreground h-4 w-4" strokeWidth={2.5} /> }}
        groups={[
          { label: "总览", items: [{ title: "管理仪表盘", url: "/admin", icon: LayoutDashboard }] },
          { label: "服务管理", items: [
            { title: "上游渠道", url: "/admin/channels", icon: Network, badge: "5" },
            { title: "模型与倍率", url: "/admin/models", icon: Cpu },
            { title: "调用日志", url: "/admin/logs", icon: ScrollText },
          ]},
          { label: "用户运营", items: [
            { title: "用户管理", url: "/admin/users", icon: Users },
            { title: "兑换码", url: "/admin/codes", icon: Ticket },
          ]},
          { label: "系统", items: [
            { title: "系统设置", url: "/admin/settings", icon: Settings },
          ]},
        ]}
        footer={
          <div className="space-y-1">
            <button
              onClick={() => { sessionStorage.removeItem(ADMIN_GATE_KEY); setUnlocked(false); }}
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-muted-foreground hover:bg-sidebar-accent/50 hover:text-foreground"
            >
              <LogOut className="h-4 w-4" /> 锁定后台
            </button>
          </div>
        }
      />
      <main className="flex-1 min-w-0 aurora-bg">
        <Outlet />
      </main>
    </div>
  );
}
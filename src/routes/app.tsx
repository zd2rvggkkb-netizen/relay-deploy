import { createFileRoute, Outlet, Link } from "@tanstack/react-router";
import { LayoutDashboard, KeyRound, BarChart3, Coins, MessageSquareCode, BookOpen, LogOut } from "lucide-react";
import { SidebarShell } from "@/components/layout/sidebar-shell";
import { BrandMark } from "@/components/brand-mark";

export const Route = createFileRoute("/app")({
  component: AppLayout,
});

function AppLayout() {
  return (
    <div className="flex min-h-screen w-full">
      <SidebarShell
        brand={{ title: "Relay Console", subtitle: "用户控制台", mark: <BrandMark /> }}
        groups={[
          {
            label: "概览",
            items: [
              { title: "仪表盘", url: "/app", icon: LayoutDashboard },
              { title: "使用日志", url: "/app/usage", icon: BarChart3 },
            ],
          },
          {
            label: "API 接入",
            items: [
              { title: "API 令牌", url: "/app/tokens", icon: KeyRound, badge: "3" },
              { title: "在线测试", url: "/app/playground", icon: MessageSquareCode },
              { title: "接入文档", url: "/app/docs", icon: BookOpen },
            ],
          },
          {
            label: "账户",
            items: [
              { title: "充值 / 兑换", url: "/app/billing", icon: Coins },
            ],
          },
        ]}
        footer={
          <Link to="/auth" className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-muted-foreground hover:bg-sidebar-accent/50 hover:text-foreground">
            <LogOut className="h-4 w-4" /> 退出登录
          </Link>
        }
      />
      <main className="flex-1 min-w-0 aurora-bg">
        <Outlet />
      </main>
    </div>
  );
}
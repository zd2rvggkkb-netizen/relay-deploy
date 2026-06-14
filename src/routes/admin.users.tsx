import { createFileRoute } from "@tanstack/react-router";
import { Search, Plus, MoreVertical, Coins, Ban, UserCheck } from "lucide-react";
import { TopBar } from "@/components/layout/top-bar";
import { PageSection } from "@/components/layout/page-section";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { users, formatCredits } from "@/lib/mock-data";

export const Route = createFileRoute("/admin/users")({
  head: () => ({ meta: [{ title: "用户管理 — Relay Admin" }] }),
  component: UsersPage,
});

function UsersPage() {
  return (
    <>
      <TopBar title="用户管理" description="管理所有注册用户、积分、状态" actions={
        <Button className="bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-glow hover:opacity-90"><Plus className="mr-1 h-4 w-4" /> 创建用户</Button>
      } />
      <div className="p-6 space-y-6">
        <div className="glass rounded-2xl p-4 flex flex-wrap gap-2">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="搜索邮箱 / 用户名..." className="pl-9 bg-surface" />
          </div>
          <Select defaultValue="all">
            <SelectTrigger className="w-32 bg-surface"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部角色</SelectItem>
              <SelectItem value="user">普通用户</SelectItem>
              <SelectItem value="admin">管理员</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="all">
            <SelectTrigger className="w-32 bg-surface"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部状态</SelectItem>
              <SelectItem value="active">活跃</SelectItem>
              <SelectItem value="suspended">已封禁</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <PageSection>
          <div className="glass overflow-hidden rounded-2xl">
            <table className="w-full text-sm">
              <thead className="border-b border-border bg-surface/50 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 text-left font-medium">用户</th>
                  <th className="px-5 py-3 text-left font-medium">角色</th>
                  <th className="px-5 py-3 text-right font-medium">余额</th>
                  <th className="px-5 py-3 text-right font-medium">累计消耗</th>
                  <th className="px-5 py-3 text-left font-medium">注册时间</th>
                  <th className="px-5 py-3 text-left font-medium">状态</th>
                  <th className="px-5 py-3 text-right font-medium">操作</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="border-b border-border/50 last:border-0 hover:bg-surface/30">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarFallback className="bg-gradient-to-br from-primary/30 to-accent/30 text-foreground text-xs font-semibold">
                            {u.name.slice(0, 1)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <div className="font-medium truncate">{u.name}</div>
                          <div className="text-xs text-muted-foreground truncate">{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <Badge variant="outline" className={u.role === "admin" ? "border-accent/30 bg-accent/10 text-accent" : "bg-surface"}>
                        {u.role === "admin" ? "管理员" : "用户"}
                      </Badge>
                    </td>
                    <td className="px-5 py-3 text-right font-mono text-sm font-semibold text-gradient">{formatCredits(u.credits)}</td>
                    <td className="px-5 py-3 text-right font-mono text-sm text-muted-foreground">{formatCredits(u.used)}</td>
                    <td className="px-5 py-3 text-xs text-muted-foreground">{u.joined}</td>
                    <td className="px-5 py-3">
                      <Badge variant="outline" className={u.status === "active" ? "border-success/30 bg-success/10 text-success" : "border-destructive/30 bg-destructive/10 text-destructive"}>
                        {u.status === "active" ? "活跃" : "已封禁"}
                      </Badge>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <Button size="icon" variant="ghost" className="h-7 w-7" title="充值"><Coins className="h-3.5 w-3.5" /></Button>
                      <Button size="icon" variant="ghost" className="h-7 w-7" title={u.status === "active" ? "封禁" : "解封"}>
                        {u.status === "active" ? <Ban className="h-3.5 w-3.5" /> : <UserCheck className="h-3.5 w-3.5" />}
                      </Button>
                      <Button size="icon" variant="ghost" className="h-7 w-7"><MoreVertical className="h-3.5 w-3.5" /></Button>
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
import { createFileRoute } from "@tanstack/react-router";
import { Save, Globe, Shield, Bell, Mail } from "lucide-react";
import { TopBar } from "@/components/layout/top-bar";
import { PageSection } from "@/components/layout/page-section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/settings")({
  head: () => ({ meta: [{ title: "系统设置 — Relay Admin" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <>
      <TopBar title="系统设置" description="站点配置、安全策略、通知" actions={
        <Button onClick={() => toast.success("设置已保存")} className="bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-glow hover:opacity-90">
          <Save className="mr-1.5 h-4 w-4" /> 保存所有更改
        </Button>
      } />
      <div className="p-6 space-y-6 max-w-4xl">
        <PageSection title="站点信息">
          <div className="glass rounded-2xl p-6 space-y-4">
            <Field label="站点名称" icon={Globe} defaultValue="Relay Console" />
            <Field label="站点 URL" defaultValue="https://your-domain.com" />
            <div className="space-y-2"><Label>站点公告</Label><Textarea defaultValue="欢迎使用 Relay AI 中转服务，所有模型按 Token 计费。" className="bg-surface" /></div>
          </div>
        </PageSection>

        <PageSection title="注册与登录">
          <div className="glass rounded-2xl p-6 divide-y divide-border/50">
            <Toggle title="开放注册" desc="允许新用户自行注册账号" defaultChecked={false} />
            <Toggle title="必须邀请码注册" desc="新用户注册必须填写有效邀请码" defaultChecked />
            <Toggle title="邮箱验证" desc="注册后需点击验证邮件激活账号" defaultChecked />
            <Toggle title="新用户赠送积分" desc="注册成功自动赠送 50,000 积分体验" defaultChecked />
          </div>
        </PageSection>

        <PageSection title="安全策略" >
          <div className="glass rounded-2xl p-6 divide-y divide-border/50">
            <Toggle title="IP 限流" desc="单 IP 60 秒内最多 30 次请求" defaultChecked icon={Shield} />
            <Toggle title="登录失败锁定" desc="5 次失败后锁定账号 30 分钟" defaultChecked />
            <Toggle title="敏感操作二次确认" desc="删除/封禁等操作需密码确认" defaultChecked />
            <Toggle title="审计日志" desc="记录所有管理员操作" defaultChecked />
          </div>
        </PageSection>

        <PageSection title="邮件 / 通知">
          <div className="glass rounded-2xl p-6 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Field label="SMTP 服务器" defaultValue="smtp.qq.com" icon={Mail} />
              <Field label="SMTP 端口" defaultValue="465" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="发送邮箱" defaultValue="noreply@relay.ai" />
              <Field label="授权码" type="password" defaultValue="••••••••" />
            </div>
            <Toggle title="低余额提醒" desc="用户余额低于 10K 时邮件通知" defaultChecked icon={Bell} />
          </div>
        </PageSection>
      </div>
    </>
  );
}

function Field({ label, defaultValue, type = "text", icon: Icon }: { label: string; defaultValue?: string; type?: string; icon?: React.ComponentType<{ className?: string }> }) {
  return (
    <div className="space-y-2">
      <Label className="flex items-center gap-1.5">{Icon && <Icon className="h-3.5 w-3.5 text-muted-foreground" />} {label}</Label>
      <Input type={type} defaultValue={defaultValue} className="bg-surface" />
    </div>
  );
}

function Toggle({ title, desc, defaultChecked, icon: Icon }: { title: string; desc: string; defaultChecked?: boolean; icon?: React.ComponentType<{ className?: string }> }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
      <div className="flex items-start gap-3 min-w-0">
        {Icon && <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"><Icon className="h-4 w-4" /></div>}
        <div className="min-w-0">
          <div className="font-medium">{title}</div>
          <div className="text-xs text-muted-foreground">{desc}</div>
        </div>
      </div>
      <Switch defaultChecked={defaultChecked} />
    </div>
  );
}
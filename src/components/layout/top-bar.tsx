import { Bell, Search, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { currentUser, formatCredits } from "@/lib/mock-data";

interface TopBarProps {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}

export function TopBar({ title, description, actions }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/70 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-4 px-6">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-3">
            <h1 className="truncate font-display text-xl font-semibold tracking-tight">{title}</h1>
            {description && (
              <span className="hidden text-sm text-muted-foreground md:inline">· {description}</span>
            )}
          </div>
        </div>

        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="搜索模型 / 日志 / 用户..." className="w-72 bg-surface pl-9" />
        </div>

        {actions}

        <div className="flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-1.5">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          <span className="font-mono text-sm font-medium">{formatCredits(currentUser.credits)}</span>
          <span className="text-xs text-muted-foreground">积分</span>
        </div>

        <Button variant="ghost" size="icon" className="rounded-xl">
          <Bell className="h-4 w-4" />
        </Button>

        <Avatar className="h-9 w-9 ring-2 ring-border">
          <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-primary-foreground text-xs font-semibold">
            {currentUser.name.slice(0, 1)}
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
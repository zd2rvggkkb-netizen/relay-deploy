import { type LucideIcon, TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  delta?: { value: number; positive?: boolean };
  icon: LucideIcon;
  accent?: "primary" | "accent" | "success" | "warning";
}

const accentMap = {
  primary: "from-primary/20 to-primary/0 text-primary",
  accent: "from-accent/20 to-accent/0 text-accent",
  success: "from-success/20 to-success/0 text-success",
  warning: "from-warning/20 to-warning/0 text-warning",
};

export function StatCard({ label, value, delta, icon: Icon, accent = "primary" }: StatCardProps) {
  return (
    <div className="glass relative overflow-hidden rounded-2xl p-5">
      <div className={cn("absolute right-0 top-0 h-24 w-24 rounded-full blur-2xl opacity-50 bg-gradient-to-br", accentMap[accent])} />
      <div className="relative flex items-start justify-between">
        <div className="min-w-0">
          <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</div>
          <div className="mt-2 font-display text-3xl font-bold tracking-tight">{value}</div>
          {delta && (
            <div className={cn("mt-1.5 flex items-center gap-1 text-xs font-medium", delta.positive !== false ? "text-success" : "text-destructive")}>
              {delta.positive !== false ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              <span>{Math.abs(delta.value)}%</span>
              <span className="text-muted-foreground">vs 上周</span>
            </div>
          )}
        </div>
        <div className={cn("grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br border border-border", accentMap[accent])}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
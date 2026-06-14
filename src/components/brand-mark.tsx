import { Zap } from "lucide-react";

export function BrandMark({ size = 18 }: { size?: number }) {
  return <Zap className="text-primary-foreground" style={{ width: size, height: size }} strokeWidth={2.5} fill="currentColor" />;
}
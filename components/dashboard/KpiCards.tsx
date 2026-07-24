import {
  AlertTriangle,
  Bot,
  Package,
  TrendingDown,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { kpiMetrics } from "@/data/mock";
import type { KpiMetric } from "@/types";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  products: Package,
  eol: AlertTriangle,
  risks: AlertTriangle,
  ai: Bot,
};

function TrendIcon({ trend }: { trend: KpiMetric["trend"] }) {
  if (trend === "up") return <TrendingUp className="h-3.5 w-3.5" />;
  if (trend === "down") return <TrendingDown className="h-3.5 w-3.5" />;
  return null;
}

export function KpiCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {kpiMetrics.map((metric) => {
        const Icon = iconMap[metric.id] ?? Package;
        return (
          <Card key={metric.id}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {metric.label}
              </CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold tracking-tight">
                {metric.value}
              </div>
              <CardDescription className="mt-1">
                {metric.description}
              </CardDescription>
              <p
                className={cn(
                  "mt-3 flex items-center gap-1 text-xs font-medium",
                  metric.trend === "up" && "text-emerald-600 dark:text-emerald-400",
                  metric.trend === "down" && "text-emerald-600 dark:text-emerald-400",
                  metric.trend === "neutral" && "text-muted-foreground"
                )}
              >
                <TrendIcon trend={metric.trend} />
                {metric.change}
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

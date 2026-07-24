import {
  Activity,
  CalendarClock,
  Gauge,
  Route,
  ShieldAlert,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { getExecutiveSummary } from "@/lib/dashboard-metrics";
import { cn } from "@/lib/utils";

const healthStyles = {
  critical: {
    badge: "danger" as const,
    bar: "bg-red-600",
    label: "Critical",
  },
  at_risk: {
    badge: "warning" as const,
    bar: "bg-amber-500",
    label: "At risk",
  },
  watch: {
    badge: "secondary" as const,
    bar: "bg-slate-500",
    label: "Watch",
  },
  healthy: {
    badge: "success" as const,
    bar: "bg-emerald-600",
    label: "Healthy",
  },
};

export function ExecutiveSummary() {
  const summary = getExecutiveSummary();
  const health = healthStyles[summary.health.label];

  const tiles = [
    {
      id: "health",
      label: "Portfolio Health",
      value: `${summary.health.score}`,
      suffix: "/100",
      description: summary.health.summary,
      icon: Activity,
      accent: (
        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <Badge variant={health.badge}>{health.label}</Badge>
            <span className="text-muted-foreground">as of {summary.asOf}</span>
          </div>
          <Progress
            value={summary.health.score}
            indicatorClassName={health.bar}
          />
        </div>
      ),
    },
    {
      id: "risk",
      label: "Overall Risk Score",
      value: `${summary.riskScore}`,
      suffix: "/100",
      description: `${summary.byRisk.Critical} critical · ${summary.byRisk.High} high · ${summary.byRisk.Medium} medium`,
      icon: Gauge,
      accent: (
        <div className="mt-4 grid grid-cols-4 gap-1.5">
          {(
            [
              ["Critical", summary.byRisk.Critical, "bg-red-600"],
              ["High", summary.byRisk.High, "bg-amber-500"],
              ["Medium", summary.byRisk.Medium, "bg-slate-400"],
              ["Low", summary.byRisk.Low, "bg-emerald-600"],
            ] as const
          ).map(([label, count, color]) => (
            <div key={label} className="text-center">
              <div className={cn("mx-auto mb-1 h-1.5 rounded-full", color)} />
              <p className="text-sm font-semibold tabular-nums">{count}</p>
              <p className="text-[10px] text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: "critical",
      label: "Critical Products",
      value: `${summary.criticalProducts}`,
      suffix: "",
      description: `${summary.productCount} products tracked in the portfolio catalog`,
      icon: ShieldAlert,
      accent: (
        <p className="mt-4 text-xs text-muted-foreground">
          Focus first on Extended Life and End of Life estates with no active
          migration wave.
        </p>
      ),
    },
    {
      id: "eol",
      label: "Upcoming End-of-Life",
      value: `${summary.upcomingEolCount}`,
      suffix: "",
      description: summary.nextEol
        ? `Next: ${summary.nextEol.product} ${summary.nextEol.version}`
        : "No EOL events in the next 12 months",
      icon: CalendarClock,
      accent: (
        <p className="mt-4 text-xs text-muted-foreground">
          {summary.nextEol
            ? `${summary.nextEol.daysRemaining} days to ${summary.nextEol.supportEnds}`
            : "Continue scheduled upgrade cadence."}
        </p>
      ),
    },
    {
      id: "migration",
      label: "Migration Readiness",
      value: `${summary.migration.score}`,
      suffix: "%",
      description: `${summary.migration.initiatives} initiatives · ${summary.migration.inScope} products in scope`,
      icon: Route,
      accent: (
        <div className="mt-4 space-y-2">
          <Progress value={summary.migration.score} />
          <p className="text-[11px] text-muted-foreground">
            Average readiness across products outside Full Support.
          </p>
        </div>
      ),
    },
  ];

  return (
    <section aria-labelledby="executive-summary-heading" className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Executive summary
          </p>
          <h3
            id="executive-summary-heading"
            className="text-lg font-semibold tracking-tight"
          >
            Portfolio health at a glance
          </h3>
        </div>
        <p className="max-w-xl text-xs text-muted-foreground sm:text-right">
          Designed for executives, TAMs, and architects to assess exposure in
          seconds—before opening detailed tables.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {tiles.map((tile, index) => {
          const Icon = tile.icon;
          return (
            <Card
              key={tile.id}
              className="copilot-enter border shadow-sm transition-shadow duration-300 hover:shadow-md"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                <CardDescription className="text-xs font-medium uppercase tracking-wide">
                  {tile.label}
                </CardDescription>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border bg-muted/60">
                  <Icon className="h-4 w-4 text-foreground" aria-hidden />
                </span>
              </CardHeader>
              <CardContent>
                <CardTitle className="flex items-baseline gap-1 text-3xl font-semibold tracking-tight">
                  <span className="tabular-nums">{tile.value}</span>
                  {tile.suffix ? (
                    <span className="text-sm font-medium text-muted-foreground">
                      {tile.suffix}
                    </span>
                  ) : null}
                </CardTitle>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {tile.description}
                </p>
                {tile.accent}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

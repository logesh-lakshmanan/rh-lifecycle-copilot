import { RiskBadge } from "@/components/common/StatusBadge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { getMigrationReadiness } from "@/lib/dashboard-metrics";

function progressTone(value: number) {
  if (value < 35) return "bg-red-600";
  if (value < 60) return "bg-amber-500";
  return "bg-emerald-600";
}

export function MigrationProgress() {
  const migration = getMigrationReadiness();

  return (
    <Card className="copilot-enter h-full overflow-hidden">
      <CardHeader className="border-b bg-muted/20">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <CardTitle>Migration progress</CardTitle>
            <CardDescription>
              Readiness indicators for products outside Full Support
            </CardDescription>
          </div>
          <div className="rounded-lg border bg-card px-3 py-2 text-right shadow-sm">
            <p className="text-[10px] uppercase tracking-wide text-muted-foreground">
              Avg readiness
            </p>
            <p className="text-xl font-semibold tabular-nums">
              {migration.score}%
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 pt-5">
        <Progress
          value={migration.score}
          className="h-2.5"
          indicatorClassName={progressTone(migration.score)}
        />
        <p className="text-xs text-muted-foreground">
          {migration.initiatives} active initiatives covering {migration.inScope}{" "}
          in-scope products.
        </p>

        <ul className="space-y-3">
          {migration.items.map((item) => (
            <li
              key={item.id}
              className="rounded-xl border bg-muted/15 p-3 transition-colors hover:bg-muted/30"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-medium tracking-tight">{item.label}</p>
                <RiskBadge risk={item.risk} />
              </div>
              <Progress
                value={item.progress}
                indicatorClassName={progressTone(item.progress)}
              />
              <div className="mt-2 flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
                <span className="line-clamp-1">{item.action}</span>
                <span className="shrink-0 tabular-nums">{item.progress}%</span>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

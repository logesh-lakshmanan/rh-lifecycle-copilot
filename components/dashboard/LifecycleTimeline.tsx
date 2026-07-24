import { PhaseBadge, RiskBadge } from "@/components/common/StatusBadge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getTimelineMilestones } from "@/lib/dashboard-metrics";
import { cn } from "@/lib/utils";

export function LifecycleTimeline() {
  const milestones = getTimelineMilestones().slice(0, 8);

  return (
    <Card className="copilot-enter h-full overflow-hidden">
      <CardHeader className="border-b bg-muted/20">
        <CardTitle>Lifecycle timeline</CardTitle>
        <CardDescription>
          Support end milestones across the tracked portfolio
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-5">
        <ol className="relative space-y-0 border-l border-border pl-5">
          {milestones.map((item, index) => (
            <li
              key={item.id}
              className="relative pb-6 last:pb-0"
              style={{ animationDelay: `${index * 40}ms` }}
            >
              <span
                className={cn(
                  "absolute -left-[1.56rem] top-1.5 h-3 w-3 rounded-full border-2 border-background shadow-sm",
                  item.risk === "Critical" && "bg-red-600",
                  item.risk === "High" && "bg-amber-500",
                  item.risk === "Medium" && "bg-slate-400",
                  item.risk === "Low" && "bg-emerald-600"
                )}
                aria-hidden
              />
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium tracking-tight">
                    {item.product}{" "}
                    <span className="text-muted-foreground">{item.version}</span>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {item.category}
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <PhaseBadge phase={item.phase} />
                  <RiskBadge risk={item.risk} />
                  <span className="rounded-md border bg-muted/40 px-2 py-0.5 text-[11px] tabular-nums text-muted-foreground">
                    {item.supportEnds}
                  </span>
                </div>
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground">
                {item.daysRemaining < 0
                  ? `Passed by ${Math.abs(item.daysRemaining)} days`
                  : `${item.daysRemaining} days remaining`}
              </p>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}

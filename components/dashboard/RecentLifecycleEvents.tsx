import { AlertTriangle, CalendarClock } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getRecentLifecycleEvents } from "@/lib/dashboard-metrics";
import type { RiskLevel } from "@/types";
import { cn } from "@/lib/utils";

function riskVariant(risk: RiskLevel) {
  if (risk === "Critical") return "danger" as const;
  if (risk === "High") return "warning" as const;
  if (risk === "Medium") return "secondary" as const;
  return "success" as const;
}

export function RecentLifecycleEvents() {
  const events = getRecentLifecycleEvents();

  return (
    <Card className="copilot-enter h-full overflow-hidden">
      <CardHeader className="border-b bg-muted/20">
        <CardTitle>Recent lifecycle events</CardTitle>
        <CardDescription>
          Milestones and risk signals executives should scan first
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-5">
        <ul className="space-y-3">
          {events.map((event, index) => {
            const Icon =
              event.type === "milestone" ? CalendarClock : AlertTriangle;
            return (
              <li
                key={event.id}
                className={cn(
                  "flex gap-3 rounded-xl border p-3 transition-colors hover:bg-muted/30",
                  "copilot-enter"
                )}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border bg-muted/60">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <p className="truncate text-sm font-medium">{event.title}</p>
                    <Badge variant={riskVariant(event.severity)}>
                      {event.severity}
                    </Badge>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {event.detail}
                  </p>
                  <p className="mt-1 text-[11px] tabular-nums text-muted-foreground">
                    {event.timestamp}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}

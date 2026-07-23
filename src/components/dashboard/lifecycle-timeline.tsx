import { CheckCircle2, Circle, CircleDot } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Customer, LifecyclePhaseStatus } from "@/types/customer";

interface LifecycleTimelineProps {
  customer: Customer;
}

const statusIcon: Record<LifecyclePhaseStatus, typeof CheckCircle2> = {
  completed: CheckCircle2,
  current: CircleDot,
  upcoming: Circle,
};

const statusStyles: Record<LifecyclePhaseStatus, string> = {
  completed: "text-emerald-600 dark:text-emerald-400",
  current: "text-primary",
  upcoming: "text-muted-foreground/50",
};

const statusBadge: Record<
  LifecyclePhaseStatus,
  { label: string; variant: "success" | "default" | "secondary" }
> = {
  completed: { label: "Completed", variant: "success" },
  current: { label: "Current", variant: "default" },
  upcoming: { label: "Upcoming", variant: "secondary" },
};

export function LifecycleTimeline({ customer }: LifecycleTimelineProps) {
  const milestones = customer.lifecycleTimeline;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Product Lifecycle Timeline</CardTitle>
        <CardDescription>
          Key milestones for {customer.product.name} ({customer.product.version})
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative space-y-0">
          {milestones.map((milestone, index) => {
            const Icon = statusIcon[milestone.status];
            const badge = statusBadge[milestone.status];
            const isLast = index === milestones.length - 1;

            return (
              <div key={milestone.label} className="relative flex gap-4 pb-8">
                {!isLast && (
                  <div
                    className={cn(
                      "absolute left-[11px] top-6 h-[calc(100%-12px)] w-0.5",
                      milestone.status === "completed"
                        ? "bg-emerald-500/40"
                        : milestone.status === "current"
                          ? "bg-primary/40"
                          : "bg-border"
                    )}
                  />
                )}
                <div className="relative z-10 mt-0.5 shrink-0">
                  <Icon
                    className={cn("h-6 w-6", statusStyles[milestone.status])}
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-1 pb-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p
                      className={cn(
                        "text-sm font-semibold",
                        milestone.status === "upcoming" &&
                          "text-muted-foreground"
                      )}
                    >
                      {milestone.label}
                    </p>
                    <Badge variant={badge.variant} className="text-[10px]">
                      {badge.label}
                    </Badge>
                  </div>
                  <p className="text-xs font-medium text-muted-foreground">
                    {formatDate(milestone.date)}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {milestone.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

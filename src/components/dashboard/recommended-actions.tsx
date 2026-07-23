import { ArrowRight, Circle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { ActionPriority, Customer } from "@/types/customer";

interface RecommendedActionsProps {
  customer: Customer;
}

const priorityConfig: Record<
  ActionPriority,
  { label: string; variant: "danger" | "warning" | "secondary" }
> = {
  high: { label: "High", variant: "danger" },
  medium: { label: "Medium", variant: "warning" },
  low: { label: "Low", variant: "secondary" },
};

export function RecommendedActions({ customer }: RecommendedActionsProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="text-base">Recommended Next Actions</CardTitle>
            <CardDescription>
              Prioritized steps for {customer.name}
            </CardDescription>
          </div>
          <Button variant="outline" size="sm" disabled>
            View journey
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {customer.nextActions.map((action, index) => {
          const config = priorityConfig[action.priority];
          return (
            <div
              key={action.id}
              className="flex gap-3 rounded-lg border p-4 transition-colors hover:bg-muted/30"
            >
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border bg-muted text-xs font-semibold">
                {index + 1}
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-medium">{action.title}</p>
                  <Badge variant={config.variant} className="text-[10px]">
                    {config.label}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  {action.description}
                </p>
              </div>
              <Circle className="mt-1 h-4 w-4 shrink-0 text-muted-foreground/40" />
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

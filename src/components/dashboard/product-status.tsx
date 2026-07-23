import { ArrowRightLeft, Clock, Package, Wrench } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { daysUntil, formatDate } from "@/lib/format";
import type { Customer, MigrationStatus } from "@/types/customer";

interface ProductStatusProps {
  customer: Customer;
}

const migrationStatusConfig: Record<
  MigrationStatus,
  { label: string; variant: "warning" | "success" | "danger" | "secondary" }
> = {
  not_started: { label: "Not Started", variant: "warning" },
  in_progress: { label: "In Progress", variant: "secondary" },
  completed: { label: "Completed", variant: "success" },
  declined: { label: "Declined", variant: "danger" },
};

export function ProductStatus({ customer }: ProductStatusProps) {
  const { product, migration } = customer;
  const daysRemaining = daysUntil(product.extendedLifeEndDate);
  const statusConfig = migrationStatusConfig[migration.status];

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <CardTitle className="text-base">Product Status</CardTitle>
            <CardDescription>
              Current lifecycle position for {product.name}
            </CardDescription>
          </div>
          <Badge variant="warning">{product.lifecyclePhase}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center gap-4 rounded-lg border bg-muted/30 p-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Package className="h-6 w-6" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-semibold">{product.name}</p>
            <p className="text-sm text-muted-foreground">{product.version}</p>
          </div>
          <Badge variant="secondary">{product.subscription}</Badge>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1 rounded-lg border p-3">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              Extended life ends
            </div>
            <p className="text-sm font-semibold">
              {formatDate(product.extendedLifeEndDate)}
            </p>
            <p className="text-xs text-muted-foreground">
              {daysRemaining > 0
                ? `${daysRemaining} days remaining`
                : "Support has ended"}
            </p>
          </div>
          <div className="space-y-1 rounded-lg border p-3">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <ArrowRightLeft className="h-3.5 w-3.5" />
              Migration status
            </div>
            <Badge variant={statusConfig.variant} className="mt-1">
              {statusConfig.label}
            </Badge>
            {migration.declineReason && (
              <p className="text-xs text-muted-foreground">
                Reason: {migration.declineReason}
              </p>
            )}
          </div>
        </div>

        {migration.recommendedPlatform && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Migration progress</span>
              <span className="font-medium">{migration.progress}%</span>
            </div>
            <Progress value={migration.progress} />
          </div>
        )}

        {migration.recommendedPlatform && !migration.declined && (
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-lg border p-3">
              <ArrowRightLeft className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">
                  Recommended platform
                </p>
                <p className="text-sm font-medium">
                  {migration.recommendedPlatform}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-lg border p-3">
              <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Migration tool</p>
                <p className="text-sm font-medium">{migration.migrationTool}</p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

import {
  AlertTriangle,
  Building2,
  Calendar,
  Crown,
  MapPin,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { Customer } from "@/types/customer";

interface CustomerSummaryProps {
  customer: Customer;
}

export function CustomerSummary({ customer }: CustomerSummaryProps) {
  const primaryTam = customer.team.find((member) => member.primary);

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <CardTitle className="text-xl">{customer.name}</CardTitle>
            <CardDescription>
              {customer.industry} · Customer since {customer.product.customerSince}
            </CardDescription>
          </div>
          <Badge variant="secondary">
            <Crown className="mr-1 h-3 w-3" />
            {customer.product.subscription}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <Building2 className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground">Industry</p>
              <p className="text-sm font-semibold">{customer.industry}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <Calendar className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                Customer since
              </p>
              <p className="text-sm font-semibold">
                {customer.product.customerSince}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <MapPin className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground">Regions</p>
              <p className="text-sm font-semibold">
                {customer.infrastructure.regions.join(", ")}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <AlertTriangle className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                Assigned TAM
              </p>
              <p className="text-sm font-semibold">{primaryTam?.name}</p>
            </div>
          </div>
        </div>

        {customer.migration.declined && (
          <>
            <Separator className="my-4" />
            <div className="flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <p className="text-sm">
                <span className="font-medium">Migration declined</span>
                <span className="text-muted-foreground">
                  {" "}
                  — Reason: {customer.migration.declineReason}
                </span>
              </p>
            </div>
          </>
        )}

        {!customer.migration.surveyCompleted && (
          <>
            <Separator className="my-4" />
            <div className="flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3">
              <AlertTriangle className="h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
              <p className="text-sm">
                <span className="font-medium">Migration intent survey incomplete</span>
                <span className="text-muted-foreground">
                  {" "}
                  — Required for account planning
                </span>
              </p>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

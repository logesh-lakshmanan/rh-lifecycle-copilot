import {
  AlertTriangle,
  ArrowRightLeft,
  Clock3,
  ShieldCheck,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { LifecycleAssessment } from "@/knowledge";

interface LifecycleAssessmentCardProps {
  assessment: LifecycleAssessment;
}

const riskVariant: Record<
  LifecycleAssessment["riskLevel"],
  "danger" | "warning" | "secondary" | "success"
> = {
  critical: "danger",
  high: "warning",
  medium: "secondary",
  low: "success",
};

const urgencyLabel: Record<LifecycleAssessment["urgency"], string> = {
  immediate: "Immediate",
  near_term: "Near term",
  planned: "Planned",
  monitor: "Monitor",
};

const supportLabel: Record<
  LifecycleAssessment["supportEligibility"]["status"],
  string
> = {
  eligible: "Eligible",
  limited: "Limited",
  ineligible: "Ineligible",
  unknown: "Unknown",
};

const readinessLabel: Record<
  LifecycleAssessment["migrationReadiness"]["level"],
  string
> = {
  not_started: "Not started",
  planning: "Planning",
  ready: "Ready",
  in_progress: "In progress",
};

export function LifecycleAssessmentCard({
  assessment,
}: LifecycleAssessmentCardProps) {
  const daysLabel =
    assessment.daysUntilSupportEnds === null
      ? "Unknown"
      : assessment.daysUntilSupportEnds <= 0
        ? "Ended"
        : `${assessment.daysUntilSupportEnds} days`;

  return (
    <Card className="copilot-enter overflow-hidden">
      <CardHeader className="border-b bg-muted/20">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <CardTitle>Lifecycle Assessment</CardTitle>
            <CardDescription>
              Decision Engine output for {assessment.productName}
            </CardDescription>
          </div>
          <Badge variant={riskVariant[assessment.riskLevel]}>
            {assessment.riskLevel} risk
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <p className="text-sm text-muted-foreground">{assessment.summary}</p>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-lg border p-4">
            <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
              <AlertTriangle className="h-3.5 w-3.5" />
              Risk level
            </div>
            <p className="text-lg font-semibold capitalize">
              {assessment.riskLevel}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Phase: {assessment.currentPhase}
            </p>
          </div>

          <div className="rounded-lg border p-4">
            <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
              <Clock3 className="h-3.5 w-3.5" />
              Urgency
            </div>
            <p className="text-lg font-semibold">
              {urgencyLabel[assessment.urgency]}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Support window: {daysLabel}
            </p>
          </div>

          <div className="rounded-lg border p-4">
            <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5" />
              Support eligibility
            </div>
            <p className="text-lg font-semibold">
              {supportLabel[assessment.supportEligibility.status]}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {assessment.supportEligibility.requiresPremium
                ? "Premium subscription required"
                : "Review subscription requirements"}
            </p>
          </div>

          <div className="rounded-lg border p-4">
            <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
              <ArrowRightLeft className="h-3.5 w-3.5" />
              Migration readiness
            </div>
            <p className="text-lg font-semibold">
              {assessment.migrationReadiness.score}/100
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {readinessLabel[assessment.migrationReadiness.level]}
            </p>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-lg border p-4">
            <p className="text-sm font-medium">Support eligibility detail</p>
            <p className="mt-2 text-sm text-muted-foreground">
              {assessment.supportEligibility.summary}
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
              <span className="rounded-md border px-2 py-1">
                Included: {assessment.supportEligibility.includedCount}
              </span>
              <span className="rounded-md border px-2 py-1">
                Unsupported: {assessment.supportEligibility.unsupportedCount}
              </span>
            </div>
          </div>

          <div className="rounded-lg border p-4">
            <p className="text-sm font-medium">Migration readiness detail</p>
            <p className="mt-2 text-sm text-muted-foreground">
              {assessment.migrationReadiness.summary}
            </p>
            <div className="mt-3 space-y-1 text-xs text-muted-foreground">
              <p>
                Platform: {assessment.migrationReadiness.recommendedPlatform}
              </p>
              <p>Tool: {assessment.migrationReadiness.migrationTool}</p>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${assessment.migrationReadiness.score}%` }}
              />
            </div>
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm font-medium">Recommended actions</p>
          <div className="space-y-2">
            {assessment.recommendedActions.map((action) => (
              <div key={action.id} className="rounded-lg border p-3">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-medium">{action.title}</p>
                  <Badge
                    variant={
                      action.priority === "high"
                        ? "danger"
                        : action.priority === "medium"
                          ? "warning"
                          : "secondary"
                    }
                  >
                    {action.priority}
                  </Badge>
                  <Badge variant="outline">{action.source}</Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {action.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

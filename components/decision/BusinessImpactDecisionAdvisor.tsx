"use client";

import {
  ArrowRightLeft,
  CheckCircle2,
  Scale,
  ShieldAlert,
  Sparkles,
  Timer,
  XCircle,
} from "lucide-react";
import { useMemo } from "react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Collapsible } from "@/components/ui/collapsible";
import { Progress } from "@/components/ui/progress";
import type { LifecycleAssessment, ProductKnowledge } from "@/knowledge";
import { buildDecisionAdvisorInsight } from "@/lib/decision-advisor";
import type {
  ImpactRiskLevel,
  MigrationComplexity,
  RecommendedDecision,
  StayVsMigrateOption,
} from "@/types/decision-advisor";
import { cn } from "@/lib/utils";

interface BusinessImpactDecisionAdvisorProps {
  productId: string;
  knowledge: ProductKnowledge;
  assessment: LifecycleAssessment;
}

const riskVariant: Record<
  ImpactRiskLevel,
  "danger" | "warning" | "secondary" | "success"
> = {
  critical: "danger",
  high: "warning",
  medium: "secondary",
  low: "success",
};

const riskBar: Record<ImpactRiskLevel, string> = {
  critical: "bg-red-600",
  high: "bg-amber-500",
  medium: "bg-slate-500",
  low: "bg-emerald-600",
};

const decisionLabel: Record<RecommendedDecision, string> = {
  migrate: "Migrate",
  stay_with_mitigation: "Stay with mitigation",
  monitor: "Monitor",
};

const complexityLabel: Record<MigrationComplexity, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
  very_high: "Very high",
};

function ComparisonColumn({
  option,
  recommended,
}: {
  option: StayVsMigrateOption;
  recommended: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border bg-card p-4",
        recommended && "border-primary/40 ring-1 ring-primary/15"
      )}
    >
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-sm font-semibold tracking-tight">{option.title}</p>
          <p className="text-xs text-muted-foreground">{option.subtitle}</p>
        </div>
        {recommended ? (
          <Badge variant="default" className="font-normal">
            Recommended
          </Badge>
        ) : (
          <Badge variant="outline" className="font-normal">
            Alternative
          </Badge>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
            Advantages
          </p>
          <ul className="space-y-2">
            {option.advantages.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
              >
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600"
                  aria-hidden
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
            Disadvantages
          </p>
          <ul className="space-y-2">
            {option.disadvantages.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
              >
                <XCircle
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-600"
                  aria-hidden
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function BusinessImpactDecisionAdvisor({
  productId,
  knowledge,
  assessment,
}: BusinessImpactDecisionAdvisorProps) {
  const insight = useMemo(
    () => buildDecisionAdvisorInsight(productId, knowledge, assessment),
    [productId, knowledge, assessment]
  );

  const recommendedSide =
    insight.decision.recommendedAction === "migrate" ? "migrate" : "stay";

  return (
    <section
      aria-labelledby="decision-advisor-heading"
      className="space-y-6"
    >
      <Card className="copilot-enter overflow-hidden">
        <CardHeader className="border-b bg-muted/20">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="space-y-2">
              <CardTitle
                id="decision-advisor-heading"
                className="flex items-center gap-2"
              >
                <Scale className="h-4 w-4 text-primary" aria-hidden />
                Business Impact & Decision Advisor
              </CardTitle>
              <CardDescription>
                Leadership-ready impact view for {insight.productName}, composed
                from KnowledgeService and Decision Engine outputs
              </CardDescription>
            </div>
            <Badge variant="outline" className="w-fit font-normal">
              Source: {insight.source} · scoring-ready
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-8 pt-5">
          <div className="grid gap-4 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div className="rounded-xl border bg-muted/20 p-5">
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Lifecycle Risk Score
                  </p>
                  <p className="mt-1 flex items-baseline gap-1">
                    <span className="text-4xl font-semibold tabular-nums tracking-tight">
                      {insight.overallRiskScore}
                    </span>
                    <span className="text-sm text-muted-foreground">/100</span>
                  </p>
                </div>
                <Badge variant={riskVariant[insight.overallRiskLevel]}>
                  {insight.overallRiskLevel}
                </Badge>
              </div>
              <Progress
                value={insight.overallRiskScore}
                className="h-2.5"
                indicatorClassName={riskBar[insight.overallRiskLevel]}
              />
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                Aggregate of support, security, compliance, operational, and
                business continuity risk categories.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-accent/30 p-5">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" aria-hidden />
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Decision summary
                </p>
                <Badge variant="default" className="font-normal">
                  {decisionLabel[insight.decision.recommendedAction]}
                </Badge>
              </div>
              <h3 className="text-base font-semibold tracking-tight">
                {insight.decision.headline}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {insight.decision.detail}
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border bg-card/80 p-3">
                  <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
                    Migration complexity
                  </p>
                  <p className="mt-1 text-sm font-semibold">
                    {complexityLabel[insight.decision.migrationComplexity]}
                  </p>
                </div>
                <div className="rounded-lg border bg-card/80 p-3">
                  <p className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wide text-muted-foreground">
                    <Timer className="h-3 w-3" aria-hidden />
                    Estimated duration
                  </p>
                  <p className="mt-1 text-sm font-semibold">
                    {insight.decision.estimatedDurationLabel}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="mb-3 flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-muted-foreground" aria-hidden />
              <p className="text-sm font-semibold tracking-tight">
                Business impact categories
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
              {insight.categories.map((category) => (
                <div
                  key={category.id}
                  className="rounded-xl border bg-card p-3.5 transition-colors hover:bg-muted/25"
                >
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <p className="text-xs font-medium leading-snug">
                      {category.label}
                    </p>
                    <Badge
                      variant={riskVariant[category.level]}
                      className="shrink-0 text-[10px]"
                    >
                      {category.level}
                    </Badge>
                  </div>
                  <p className="text-2xl font-semibold tabular-nums tracking-tight">
                    {category.score}
                  </p>
                  <Progress
                    value={category.score}
                    className="mt-2 h-1.5"
                    indicatorClassName={riskBar[category.level]}
                  />
                  <p className="mt-2 line-clamp-3 text-[11px] leading-relaxed text-muted-foreground">
                    {category.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-3 flex items-center gap-2">
              <ArrowRightLeft className="h-4 w-4 text-muted-foreground" aria-hidden />
              <p className="text-sm font-semibold tracking-tight">
                Stay vs Migrate
              </p>
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              {insight.comparison.map((option) => (
                <ComparisonColumn
                  key={option.id}
                  option={option}
                  recommended={option.id === recommendedSide}
                />
              ))}
            </div>
          </div>

          <Collapsible title="Why this recommendation?" defaultOpen={false}>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                  Lifecycle status
                </p>
                <p className="mt-1 leading-relaxed text-muted-foreground">
                  {insight.rationale.lifecycleStatus}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                  Support policy
                </p>
                <p className="mt-1 leading-relaxed text-muted-foreground">
                  {insight.rationale.supportPolicy}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                  Migration guidance
                </p>
                <p className="mt-1 leading-relaxed text-muted-foreground">
                  {insight.rationale.migrationGuidance}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                  Strategic rationale
                </p>
                <p className="mt-1 leading-relaxed text-muted-foreground">
                  {insight.rationale.strategicRationale}
                </p>
              </div>
            </div>
          </Collapsible>
        </CardContent>
      </Card>
    </section>
  );
}

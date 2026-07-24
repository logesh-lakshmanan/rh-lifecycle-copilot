"use client";

import Link from "next/link";
import { ArrowRight, Compass, Layers3 } from "lucide-react";

import { DashboardSkeleton } from "@/components/common/LoadingSkeletons";
import { ExecutiveBriefing } from "@/components/dashboard/ExecutiveBriefing";
import { ExecutiveSummary } from "@/components/dashboard/ExecutiveSummary";
import { LifecycleTimeline } from "@/components/dashboard/LifecycleTimeline";
import { MigrationProgress } from "@/components/dashboard/MigrationProgress";
import { PortfolioDistribution } from "@/components/dashboard/PortfolioDistribution";
import { PriorityRecommendations } from "@/components/dashboard/PriorityRecommendations";
import { RecentLifecycleEvents } from "@/components/dashboard/RecentLifecycleEvents";
import { RiskHeatMap } from "@/components/dashboard/RiskHeatMap";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useDemoLoading } from "@/hooks/use-demo-loading";

export function ExecutiveCommandCenter() {
  const loading = useDemoLoading(500);

  if (loading) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="space-y-8">
      <Card className="copilot-enter overflow-hidden border shadow-sm">
        <CardHeader className="border-b bg-muted/25 pb-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Lifecycle Command Center
              </p>
              <CardTitle className="text-xl tracking-tight sm:text-2xl">
                Executive portfolio posture
              </CardTitle>
              <CardDescription className="max-w-2xl text-sm">
                A Red Hat–inspired command view of health, risk, end-of-life
                pressure, and migration readiness—built for rapid executive and
                TAM decisioning.
              </CardDescription>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/lifecycle-explorer">
                <Button variant="outline" size="sm">
                  <Layers3 className="h-3.5 w-3.5" />
                  Explore products
                </Button>
              </Link>
              <Link href="/portfolio-assessment">
                <Button size="sm">
                  <Compass className="h-3.5 w-3.5" />
                  Portfolio assessment
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-8 pt-6">
          <ExecutiveBriefing />
          <ExecutiveSummary />

          <div className="grid gap-6 xl:grid-cols-2">
            <LifecycleTimeline />
            <RiskHeatMap />
          </div>

          <div className="grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <MigrationProgress />
            <PriorityRecommendations />
          </div>

          <PortfolioDistribution />

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
            <RecentLifecycleEvents />
            <Card className="copilot-enter border-dashed bg-muted/15">
              <CardHeader>
                <CardTitle>How to read this view</CardTitle>
                <CardDescription>
                  A 30-second briefing sequence for leadership reviews
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p>1. Confirm Portfolio Health and Overall Risk Score.</p>
                <p>2. Scan Critical Products and the next EOL milestone.</p>
                <p>3. Use the heat map to locate concentrated category risk.</p>
                <p>4. Align owners to the top priority recommendations.</p>
                <p>
                  5. Track migration readiness before the next quarterly review.
                </p>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

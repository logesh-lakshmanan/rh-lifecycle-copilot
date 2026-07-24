"use client";

import { FileUp, RefreshCw } from "lucide-react";
import { useState } from "react";

import { PageHeader } from "@/components/common/PageHeader";
import { RiskBadge } from "@/components/common/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  assessCustomerInventory,
  mockCustomerInventory,
  type PortfolioAssessmentResult,
  type PortfolioHealthLabel,
} from "@/knowledge";

const healthVariant: Record<
  PortfolioHealthLabel,
  "danger" | "warning" | "secondary" | "success"
> = {
  critical: "danger",
  at_risk: "warning",
  stable: "secondary",
  healthy: "success",
};

function loadMockAssessment(): PortfolioAssessmentResult {
  return assessCustomerInventory(mockCustomerInventory);
}

export function PortfolioAssessmentView() {
  const [result, setResult] = useState<PortfolioAssessmentResult>(() =>
    loadMockAssessment()
  );

  function handleSimulateUpload() {
    // Future: parse uploaded CSV via parseInventoryCsv + mapCsvRowsToInventory,
    // then pass CustomerInventory into assessCustomerInventory unchanged.
    setResult(loadMockAssessment());
  }

  return (
    <>
      <PageHeader
        eyebrow="Decision Engine"
        title="Portfolio Assessment"
        description="Analyze customer inventory across RHV, RHEL, OpenShift, and Satellite using the Decision Engine"
      >
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" onClick={handleSimulateUpload}>
            <RefreshCw className="h-4 w-4" />
            Reload mock inventory
          </Button>
          <Button type="button" variant="secondary" disabled>
            <FileUp className="h-4 w-4" />
            Upload CSV (soon)
          </Button>
        </div>
      </PageHeader>

      <div className="space-y-6">
        <Card className="copilot-enter overflow-hidden">
          <CardHeader className="border-b bg-muted/20">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <CardTitle>Overall portfolio health</CardTitle>
                <CardDescription>
                  {result.inventory.customerName} · source:{" "}
                  {result.inventory.source}
                </CardDescription>
              </div>
              <Badge variant={healthVariant[result.health.label]}>
                {result.health.label.replace("_", " ")}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-5 pt-5">
            <p className="text-sm leading-relaxed text-muted-foreground">
              {result.health.summary}
            </p>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
              {[
                ["Health score", result.health.score],
                ["Critical", result.health.criticalCount],
                ["High", result.health.highCount],
                ["Medium", result.health.mediumCount],
                [
                  "Items assessed",
                  `${result.health.assessedItems}/${result.health.totalItems}`,
                ],
              ].map(([label, value]) => (
                <div
                  key={String(label)}
                  className="rounded-xl border bg-muted/20 p-3.5 transition-colors hover:bg-muted/35"
                >
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {label}
                  </p>
                  <p className="mt-1 text-2xl font-semibold tabular-nums tracking-tight">
                    {value}
                  </p>
                </div>
              ))}
            </div>
            <Progress value={result.health.score} className="h-2.5" />
          </CardContent>
        </Card>

        <Card className="copilot-enter overflow-hidden">
          <CardHeader className="border-b bg-muted/20">
            <CardTitle>Inventory assessments</CardTitle>
            <CardDescription>
              Each inventory item is evaluated through the shared Decision Engine
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-5">
            <div className="overflow-x-auto rounded-xl border">
              <table className="w-full min-w-[960px] text-left text-sm">
                <thead className="sticky top-0 z-10 border-b bg-muted/60 backdrop-blur">
                  <tr>
                    {[
                      "Product",
                      "Version",
                      "Environment",
                      "Quantity",
                      "Lifecycle status",
                      "Risk",
                      "Recommended action",
                    ].map((heading) => (
                      <th
                        key={heading}
                        className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {result.items.map((entry) => (
                    <tr
                      key={entry.item.id}
                      className="interactive-row border-b last:border-0"
                    >
                      <td className="px-4 py-3.5">
                        <p className="font-medium tracking-tight">
                          {entry.item.productName}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {entry.item.owner ?? "Unassigned"}
                          {entry.item.region ? ` · ${entry.item.region}` : ""}
                        </p>
                      </td>
                      <td className="px-4 py-3.5 tabular-nums">
                        {entry.item.version}
                      </td>
                      <td className="px-4 py-3.5 capitalize">
                        {entry.item.environment}
                      </td>
                      <td className="px-4 py-3.5 tabular-nums">
                        {entry.item.quantity} {entry.item.quantityUnit}
                      </td>
                      <td className="px-4 py-3.5">{entry.lifecycleStatus}</td>
                      <td className="px-4 py-3.5">
                        <RiskBadge risk={entry.riskLevel} />
                      </td>
                      <td className="px-4 py-3.5 text-muted-foreground">
                        {entry.recommendedAction}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

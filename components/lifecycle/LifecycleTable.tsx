"use client";

import { PackageSearch, Search } from "lucide-react";
import { useMemo, useState } from "react";

import { EmptyState } from "@/components/common/EmptyState";
import { TableSkeleton } from "@/components/common/LoadingSkeletons";
import { PhaseBadge, RiskBadge } from "@/components/common/StatusBadge";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { lifecycleProducts } from "@/data/mock";
import { useDemoLoading } from "@/hooks/use-demo-loading";

export function LifecycleTable() {
  const loading = useDemoLoading(400);
  const [query, setQuery] = useState("");
  const [phase, setPhase] = useState<string>("all");
  const [risk, setRisk] = useState<string>("all");

  const filtered = useMemo(() => {
    return lifecycleProducts.filter((item) => {
      const matchesQuery =
        query.trim() === "" ||
        `${item.product} ${item.version} ${item.category}`
          .toLowerCase()
          .includes(query.toLowerCase());
      const matchesPhase = phase === "all" || item.phase === phase;
      const matchesRisk = risk === "all" || item.risk === risk;
      return matchesQuery && matchesPhase && matchesRisk;
    });
  }, [query, phase, risk]);

  return (
    <Card className="overflow-hidden">
      <CardHeader className="border-b bg-muted/20">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <CardTitle>Product lifecycle inventory</CardTitle>
            <CardDescription>
              Search and filter Red Hat products by phase and risk
            </CardDescription>
          </div>
          <Badge variant="outline" className="font-normal">
            {lifecycleProducts.length} products
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 pt-5">
        {loading ? (
          <TableSkeleton />
        ) : (
          <>
            <div className="sticky-toolbar -mx-5 space-y-3 px-5 py-3 sm:-mx-6 sm:px-6">
              <div className="flex flex-col gap-3 md:flex-row">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search products, versions, categories..."
                    className="bg-background pl-9"
                    aria-label="Search products"
                  />
                </div>
                <Select
                  value={phase}
                  onChange={(e) => setPhase(e.target.value)}
                  aria-label="Filter by phase"
                  className="md:w-48"
                >
                  <option value="all">All phases</option>
                  <option value="Full Support">Full Support</option>
                  <option value="Maintenance Support">Maintenance Support</option>
                  <option value="Extended Life">Extended Life</option>
                  <option value="End of Life">End of Life</option>
                </Select>
                <Select
                  value={risk}
                  onChange={(e) => setRisk(e.target.value)}
                  aria-label="Filter by risk"
                  className="md:w-40"
                >
                  <option value="all">All risks</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </Select>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border">
              <table className="w-full min-w-[880px] text-left text-sm">
                <thead className="sticky top-0 z-10 border-b bg-muted/60 backdrop-blur">
                  <tr>
                    <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Product
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Version
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Phase
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Support ends
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Risk
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Recommended action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((item) => (
                    <tr key={item.id} className="interactive-row border-b last:border-0">
                      <td className="px-4 py-3.5">
                        <div>
                          <p className="font-medium tracking-tight">
                            {item.product}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {item.category}
                          </p>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 tabular-nums">{item.version}</td>
                      <td className="px-4 py-3.5">
                        <PhaseBadge phase={item.phase} />
                      </td>
                      <td className="px-4 py-3.5 tabular-nums text-muted-foreground">
                        {item.supportEnds}
                      </td>
                      <td className="px-4 py-3.5">
                        <RiskBadge risk={item.risk} />
                      </td>
                      <td className="px-4 py-3.5 text-muted-foreground">
                        {item.recommendedAction}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 ? (
                <EmptyState
                  icon={PackageSearch}
                  title="No products match your filters"
                  description="Try clearing the search query or widening the phase and risk filters to see more of the portfolio."
                  actionLabel="Reset filters"
                  onAction={() => {
                    setQuery("");
                    setPhase("all");
                    setRisk("all");
                  }}
                  className="m-4 border-0 bg-transparent py-10"
                />
              ) : null}
            </div>
            <p className="text-xs text-muted-foreground">
              Showing{" "}
              <span className="font-medium text-foreground">
                {filtered.length}
              </span>{" "}
              of {lifecycleProducts.length} products
            </p>
          </>
        )}
      </CardContent>
    </Card>
  );
}

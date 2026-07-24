"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";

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
import type { LifecyclePhase, RiskLevel } from "@/types";

const phaseVariant: Record<
  LifecyclePhase,
  "success" | "warning" | "danger" | "secondary"
> = {
  "Full Support": "success",
  "Maintenance Support": "secondary",
  "Extended Life": "warning",
  "End of Life": "danger",
};

const riskVariant: Record<RiskLevel, "success" | "warning" | "danger" | "secondary"> =
  {
    Low: "success",
    Medium: "secondary",
    High: "warning",
    Critical: "danger",
  };

export function LifecycleTable() {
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
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Product lifecycle inventory</CardTitle>
        <CardDescription>
          Search and filter Red Hat products by phase and risk
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col gap-3 md:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, versions, categories..."
              className="pl-9"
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

        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="border-b bg-muted/40">
              <tr>
                <th className="px-4 py-3 font-medium">Product</th>
                <th className="px-4 py-3 font-medium">Version</th>
                <th className="px-4 py-3 font-medium">Phase</th>
                <th className="px-4 py-3 font-medium">Support ends</th>
                <th className="px-4 py-3 font-medium">Risk</th>
                <th className="px-4 py-3 font-medium">Recommended action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id} className="border-b last:border-0">
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-medium">{item.product}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.category}
                      </p>
                    </div>
                  </td>
                  <td className="px-4 py-3">{item.version}</td>
                  <td className="px-4 py-3">
                    <Badge variant={phaseVariant[item.phase]}>{item.phase}</Badge>
                  </td>
                  <td className="px-4 py-3">{item.supportEnds}</td>
                  <td className="px-4 py-3">
                    <Badge variant={riskVariant[item.risk]}>{item.risk}</Badge>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {item.recommendedAction}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-8 text-center text-muted-foreground"
                  >
                    No products match your filters.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground">
          Showing {filtered.length} of {lifecycleProducts.length} products
        </p>
      </CardContent>
    </Card>
  );
}

import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { lifecycleProducts } from "@/data/mock";

const recommendations = [
  "Schedule MTV discovery for RHV 4.4 SP1 clusters",
  "Prioritize RHEL 7.9 upgrade wave for Q3",
  "Align OCP 4.12 and ODF upgrade windows",
];

export function DashboardOverview() {
  const critical = lifecycleProducts
    .filter((p) => p.risk === "Critical" || p.risk === "High")
    .slice(0, 4);

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-3">
          <div>
            <CardTitle className="text-base">Priority products</CardTitle>
            <CardDescription>
              Highest risk items requiring attention
            </CardDescription>
          </div>
          <Link href="/lifecycle-explorer">
            <Button variant="outline" size="sm">
              View all
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent className="space-y-3">
          {critical.map((product) => (
            <div
              key={product.id}
              className="flex items-center justify-between gap-3 rounded-lg border p-3"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">
                  {product.product} {product.version}
                </p>
                <p className="text-xs text-muted-foreground">
                  Support ends {product.supportEnds}
                </p>
              </div>
              <Badge
                variant={product.risk === "Critical" ? "danger" : "warning"}
              >
                {product.risk}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">AI recommendations</CardTitle>
          <CardDescription>
            Suggested next actions from Lifecycle Copilot
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {recommendations.map((item) => (
            <div
              key={item}
              className="flex items-start gap-3 rounded-lg border p-3 text-sm"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              {item}
            </div>
          ))}
          <Link href="/ai-assistant" className="block">
            <Button variant="outline" className="w-full">
              Open AI Assistant
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}

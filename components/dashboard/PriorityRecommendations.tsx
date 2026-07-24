import { ArrowRight, Sparkles } from "lucide-react";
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
import { getPriorityRecommendations } from "@/lib/dashboard-metrics";
import type { RiskLevel } from "@/types";

function riskVariant(risk: RiskLevel) {
  if (risk === "Critical") return "danger" as const;
  if (risk === "High") return "warning" as const;
  if (risk === "Medium") return "secondary" as const;
  return "success" as const;
}

export function PriorityRecommendations() {
  const recommendations = getPriorityRecommendations();

  return (
    <Card className="copilot-enter h-full overflow-hidden">
      <CardHeader className="flex flex-row items-start justify-between gap-3 border-b bg-muted/20">
        <div>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" aria-hidden />
            Top priority recommendations
          </CardTitle>
          <CardDescription>
            Highest-impact actions derived from portfolio risk and EOL proximity
          </CardDescription>
        </div>
        <Link href="/ai-assistant">
          <Button variant="outline" size="sm">
            Ask Copilot
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent className="space-y-3 pt-5">
        {recommendations.map((item) => (
          <article
            key={item.id}
            className="rounded-xl border bg-card p-3 transition-colors hover:bg-muted/30"
          >
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border bg-muted text-[11px] font-semibold tabular-nums">
                {item.rank}
              </span>
              <Badge variant={riskVariant(item.risk)}>{item.risk}</Badge>
              <span className="text-[11px] text-muted-foreground">
                {item.phase} · ends {item.supportEnds}
              </span>
            </div>
            <h4 className="text-sm font-semibold leading-snug">{item.title}</h4>
            <p className="mt-1 text-xs text-muted-foreground">{item.product}</p>
          </article>
        ))}
      </CardContent>
    </Card>
  );
}

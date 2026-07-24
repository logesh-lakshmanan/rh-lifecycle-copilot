import { ArrowRight, Megaphone } from "lucide-react";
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
import { getExecutiveBriefing } from "@/lib/dashboard-metrics";

export function ExecutiveBriefing() {
  const briefing = getExecutiveBriefing();

  return (
    <section aria-labelledby="executive-briefing-heading">
      <Card className="copilot-enter overflow-hidden border-primary/15 shadow-sm">
        <CardHeader className="border-b bg-muted/25 pb-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border bg-card shadow-sm">
                  <Megaphone className="h-4 w-4 text-primary" aria-hidden />
                </span>
                <Badge variant="outline" className="font-normal">
                  Leadership narrative
                </Badge>
                <Badge variant="secondary" className="font-normal">
                  as of {briefing.asOf}
                </Badge>
              </div>
              <CardTitle id="executive-briefing-heading">
                {briefing.title}
              </CardTitle>
              <CardDescription>{briefing.subtitle}</CardDescription>
            </div>
            <Link href="/ai-assistant">
              <Button variant="outline" size="sm">
                Discuss with Copilot
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent className="space-y-5 pt-5">
          <p className="max-w-4xl text-base leading-relaxed text-foreground sm:text-[1.05rem]">
            {briefing.narrative}
          </p>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {briefing.highlights.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border bg-muted/20 p-3.5 transition-colors hover:bg-muted/35"
              >
                <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                  {item.label}
                </p>
                <p className="mt-1 text-lg font-semibold tracking-tight tabular-nums">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-dashed bg-card/80 p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Near-term leadership priorities
            </p>
            <ul className="mt-2 grid gap-2 sm:grid-cols-2">
              {briefing.priorities.map((priority) => (
                <li
                  key={priority}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                    aria-hidden
                  />
                  <span>{priority}</span>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

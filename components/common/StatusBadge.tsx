import { Badge } from "@/components/ui/badge";
import type { LifecyclePhase, RiskLevel } from "@/types";
import { cn } from "@/lib/utils";

type BadgeTone = "success" | "warning" | "danger" | "secondary" | "outline";

const phaseTone: Record<LifecyclePhase, BadgeTone> = {
  "Full Support": "success",
  "Maintenance Support": "secondary",
  "Extended Life": "warning",
  "End of Life": "danger",
};

const riskTone: Record<string, BadgeTone> = {
  Low: "success",
  Medium: "secondary",
  High: "warning",
  Critical: "danger",
  low: "success",
  medium: "secondary",
  high: "warning",
  critical: "danger",
  unknown: "outline",
};

function formatRiskLabel(risk: string) {
  if (!risk) return risk;
  return risk.charAt(0).toUpperCase() + risk.slice(1);
}

export function PhaseBadge({
  phase,
  className,
}: {
  phase: LifecyclePhase;
  className?: string;
}) {
  return (
    <Badge variant={phaseTone[phase]} className={cn("font-medium", className)}>
      {phase}
    </Badge>
  );
}

export function RiskBadge({
  risk,
  className,
}: {
  risk: RiskLevel | string;
  className?: string;
}) {
  return (
    <Badge
      variant={riskTone[risk] ?? "outline"}
      className={cn("font-medium", className)}
    >
      {formatRiskLabel(risk)}
    </Badge>
  );
}

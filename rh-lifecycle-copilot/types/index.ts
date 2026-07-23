export type LifecyclePhase =
  | "Full Support"
  | "Maintenance Support"
  | "Extended Life"
  | "End of Life";

export type RiskLevel = "Low" | "Medium" | "High" | "Critical";

export interface LifecycleProduct {
  id: string;
  product: string;
  version: string;
  phase: LifecyclePhase;
  supportEnds: string;
  risk: RiskLevel;
  category: string;
  recommendedAction: string;
}

export interface KpiMetric {
  id: string;
  label: string;
  value: string;
  change: string;
  trend: "up" | "down" | "neutral";
  description: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface ReportSummary {
  id: string;
  title: string;
  value: string;
  description: string;
}

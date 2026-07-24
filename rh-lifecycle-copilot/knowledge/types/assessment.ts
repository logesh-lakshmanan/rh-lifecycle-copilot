/**
 * Standardized lifecycle assessment produced by the Decision Engine.
 */

export type RiskLevel = "critical" | "high" | "medium" | "low";

export type AssessmentUrgency =
  | "immediate"
  | "near_term"
  | "planned"
  | "monitor";

export type SupportEligibilityStatus =
  | "eligible"
  | "limited"
  | "ineligible"
  | "unknown";

export type MigrationReadinessLevel =
  | "not_started"
  | "planning"
  | "ready"
  | "in_progress";

export interface SupportEligibility {
  status: SupportEligibilityStatus;
  summary: string;
  requiresPremium: boolean;
  includedCount: number;
  unsupportedCount: number;
}

export interface MigrationReadiness {
  score: number;
  level: MigrationReadinessLevel;
  recommendedPlatform: string;
  migrationTool: string;
  summary: string;
  blockers: string[];
  enablers: string[];
}

export interface RecommendedAction {
  id: string;
  priority: "high" | "medium" | "low";
  title: string;
  description: string;
  source: "customer_action" | "engine";
}

export interface LifecycleAssessment {
  productId: string;
  productName: string;
  shortName: string;
  currentPhase: string;
  riskLevel: RiskLevel;
  urgency: AssessmentUrgency;
  daysUntilSupportEnds: number | null;
  supportEligibility: SupportEligibility;
  migrationReadiness: MigrationReadiness;
  recommendedActions: RecommendedAction[];
  summary: string;
  assessedAt: string;
}

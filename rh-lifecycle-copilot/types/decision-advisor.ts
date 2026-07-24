/**
 * Business Impact & Decision Advisor view models.
 *
 * Presentation contracts separate from Decision Engine / ProductKnowledge.
 * Swap `buildDecisionAdvisorInsight` later for dynamic scoring APIs.
 */

export type ImpactRiskLevel = "critical" | "high" | "medium" | "low";

export type ImpactCategoryId =
  | "support"
  | "security"
  | "compliance"
  | "operational"
  | "business_continuity";

export type RecommendedDecision =
  | "migrate"
  | "stay_with_mitigation"
  | "monitor";

export type MigrationComplexity =
  | "low"
  | "medium"
  | "high"
  | "very_high";

export interface ImpactCategoryScore {
  id: ImpactCategoryId;
  label: string;
  score: number;
  level: ImpactRiskLevel;
  summary: string;
}

export interface StayVsMigrateOption {
  id: "stay" | "migrate";
  title: string;
  subtitle: string;
  advantages: string[];
  disadvantages: string[];
}

export interface DecisionSummary {
  recommendedAction: RecommendedDecision;
  headline: string;
  detail: string;
  migrationComplexity: MigrationComplexity;
  estimatedDurationDays: number;
  estimatedDurationLabel: string;
}

export interface RecommendationRationale {
  lifecycleStatus: string;
  supportPolicy: string;
  migrationGuidance: string;
  strategicRationale: string;
}

export interface DecisionAdvisorInsight {
  productId: string;
  productName: string;
  shortName: string;
  currentPlatformLabel: string;
  recommendedPlatform: string;
  overallRiskScore: number;
  overallRiskLevel: ImpactRiskLevel;
  categories: ImpactCategoryScore[];
  comparison: [StayVsMigrateOption, StayVsMigrateOption];
  decision: DecisionSummary;
  rationale: RecommendationRationale;
  /**
   * Persistence/source marker for future API wiring.
   */
  source: "mock";
}

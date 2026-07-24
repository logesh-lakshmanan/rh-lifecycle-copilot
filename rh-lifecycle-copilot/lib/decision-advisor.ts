import type { LifecycleAssessment, ProductKnowledge } from "@/knowledge";
import type {
  DecisionAdvisorInsight,
  ImpactCategoryScore,
  ImpactRiskLevel,
  MigrationComplexity,
  RecommendedDecision,
} from "@/types/decision-advisor";
import { buildMigrationPlan, computePlanProgress } from "@/lib/migration-planner";

function scoreToLevel(score: number): ImpactRiskLevel {
  if (score >= 80) return "critical";
  if (score >= 60) return "high";
  if (score >= 40) return "medium";
  return "low";
}

function average(values: number[]): number {
  if (values.length === 0) return 0;
  return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
}

function complexityFromDays(days: number): MigrationComplexity {
  if (days >= 90) return "very_high";
  if (days >= 60) return "high";
  if (days >= 30) return "medium";
  return "low";
}

function decisionFromAssessment(
  assessment: LifecycleAssessment
): RecommendedDecision {
  if (
    assessment.riskLevel === "critical" ||
    assessment.urgency === "immediate" ||
    assessment.urgency === "near_term"
  ) {
    return "migrate";
  }
  if (assessment.riskLevel === "high" || assessment.riskLevel === "medium") {
    return "stay_with_mitigation";
  }
  return "monitor";
}

/**
 * Category score seeds keyed by product id for deterministic demos.
 * Missing products fall back to assessment-derived heuristics.
 */
const CATEGORY_OVERRIDES: Record<
  string,
  Partial<Record<ImpactCategoryScore["id"], number>>
> = {
  rhv: {
    support: 88,
    security: 82,
    compliance: 79,
    operational: 74,
    business_continuity: 86,
  },
};

function deriveCategoryScores(
  productId: string,
  assessment: LifecycleAssessment,
  knowledge: ProductKnowledge
): ImpactCategoryScore[] {
  const base =
    assessment.riskLevel === "critical"
      ? 85
      : assessment.riskLevel === "high"
        ? 70
        : assessment.riskLevel === "medium"
          ? 50
          : 25;

  const overrides = CATEGORY_OVERRIDES[productId] ?? {};
  const supportGap = knowledge.supportLimitations.unsupported.length * 4;
  const riskNotes = knowledge.supportLimitations.riskNotes.length * 3;

  const raw: Array<Omit<ImpactCategoryScore, "level">> = [
    {
      id: "support",
      label: "Support risk",
      score: overrides.support ?? Math.min(100, base + supportGap),
      summary:
        assessment.supportEligibility.summary ||
        knowledge.supportPolicy.summary,
    },
    {
      id: "security",
      label: "Security risk",
      score: overrides.security ?? Math.min(100, base + riskNotes),
      summary:
        knowledge.supportLimitations.riskNotes[0] ??
        "Security exposure rises as lifecycle coverage narrows.",
    },
    {
      id: "compliance",
      label: "Compliance risk",
      score: overrides.compliance ?? Math.min(100, base + 4),
      summary:
        "Audit and regulatory posture weakens when products leave full support windows.",
    },
    {
      id: "operational",
      label: "Operational risk",
      score: overrides.operational ?? Math.min(100, base - 4),
      summary:
        "Day-2 operations become harder as tooling, skills, and vendor response options shrink.",
    },
    {
      id: "business_continuity",
      label: "Business continuity",
      score: overrides.business_continuity ?? Math.min(100, base + 6),
      summary:
        "Extended Life end dates create concentration risk for continuity and recovery planning.",
    },
  ];

  return raw.map((category) => ({
    ...category,
    level: scoreToLevel(category.score),
  }));
}

/**
 * Builds Business Impact & Decision Advisor insight from existing knowledge + assessment.
 * Future: replace internals with a scoring service while keeping DecisionAdvisorInsight.
 */
export function buildDecisionAdvisorInsight(
  productId: string,
  knowledge: ProductKnowledge,
  assessment: LifecycleAssessment
): DecisionAdvisorInsight {
  const categories = deriveCategoryScores(productId, assessment, knowledge);
  const overallRiskScore = average(categories.map((category) => category.score));
  const overallRiskLevel = scoreToLevel(overallRiskScore);
  const plan = buildMigrationPlan(productId, knowledge);
  const planProgress = computePlanProgress(plan.tasks);
  const estimatedDurationDays =
    planProgress.remainingDays || plan.estimatedTotalDays;
  const recommendedAction = decisionFromAssessment(assessment);
  const migrationComplexity = complexityFromDays(estimatedDurationDays);

  const currentLabel = `${knowledge.productOverview.shortName}`;
  const recommendedPlatform =
    knowledge.migrationRecommendation.recommendedPlatform;

  const decisionHeadlines: Record<RecommendedDecision, string> = {
    migrate: `Migrate from ${currentLabel} to ${recommendedPlatform}`,
    stay_with_mitigation: `Remain on ${currentLabel} only with active mitigation`,
    monitor: `Monitor ${currentLabel} and continue planned upgrades`,
  };

  const decisionDetails: Record<RecommendedDecision, string> = {
    migrate: `${assessment.summary} Completing migration before ${knowledge.lifecycleStatus.extendedLifeEnds} materially reduces support, security, and continuity exposure.`,
    stay_with_mitigation: `${assessment.summary} Staying requires Premium coverage, documented exceptions, and a dated exit plan.`,
    monitor: `${assessment.summary} Current posture is manageable; continue lifecycle hygiene and revisit at the next milestone.`,
  };

  return {
    productId,
    productName: knowledge.productOverview.name,
    shortName: knowledge.productOverview.shortName,
    currentPlatformLabel: currentLabel,
    recommendedPlatform,
    overallRiskScore,
    overallRiskLevel,
    categories,
    comparison: [
      {
        id: "stay",
        title: `Stay on ${currentLabel}`,
        subtitle: "Remain on the current platform",
        advantages: [
          "Avoids near-term migration disruption and change freezes",
          "Preserves familiar operational runbooks and tooling",
          "Can buy time if Premium Extended Life entitlements are confirmed",
        ],
        disadvantages: [
          ...knowledge.supportLimitations.unsupported.slice(0, 2),
          "Security and compliance exposure increase as support windows close",
          "Skills and vendor response options continue to shrink over time",
        ],
      },
      {
        id: "migrate",
        title: `Migrate to ${recommendedPlatform}`,
        subtitle: `Using ${knowledge.migrationRecommendation.migrationTool}`,
        advantages: [
          ...knowledge.migrationRecommendation.benefits.slice(0, 3),
          "Restores a supported lifecycle path and long-term roadmap alignment",
        ],
        disadvantages: [
          ...knowledge.migrationRecommendation.considerations.slice(0, 2),
          `Estimated effort: ${estimatedDurationDays} days across migration workstreams`,
        ],
      },
    ],
    decision: {
      recommendedAction,
      headline: decisionHeadlines[recommendedAction],
      detail: decisionDetails[recommendedAction],
      migrationComplexity,
      estimatedDurationDays,
      estimatedDurationLabel:
        estimatedDurationDays >= 60
          ? `${Math.round(estimatedDurationDays / 30)} months (est.)`
          : `${estimatedDurationDays} days (est.)`,
    },
    rationale: {
      lifecycleStatus: `${knowledge.lifecycleStatus.currentPhase}: ${knowledge.lifecycleStatus.statusSummary}`,
      supportPolicy: knowledge.supportPolicy.summary,
      migrationGuidance: `${knowledge.migrationRecommendation.rationale} Tooling: ${knowledge.migrationRecommendation.migrationTool}.`,
      strategicRationale:
        knowledge.aiContextNotes.mustEmphasize.slice(0, 2).join(" ") ||
        assessment.summary,
    },
    source: "mock",
  };
}

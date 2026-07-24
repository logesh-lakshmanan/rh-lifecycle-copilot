import type {
  AssessmentUrgency,
  LifecycleAssessment,
  MigrationReadiness,
  MigrationReadinessLevel,
  RecommendedAction,
  RiskLevel,
  SupportEligibility,
  SupportEligibilityStatus,
} from "@/knowledge/types/assessment";
import type { ProductKnowledge } from "@/knowledge/types/product-knowledge";
import { knowledgeService } from "@/knowledge/services/knowledge-service";

export interface AssessProductOptions {
  productId: string;
  /**
   * Optional reference date for deterministic testing.
   * Defaults to the current date.
   */
  asOf?: Date;
}

function daysBetween(from: Date, to: Date): number {
  const msPerDay = 1000 * 60 * 60 * 24;
  const start = Date.UTC(from.getFullYear(), from.getMonth(), from.getDate());
  const end = Date.UTC(to.getFullYear(), to.getMonth(), to.getDate());
  return Math.ceil((end - start) / msPerDay);
}

function parseDate(value: string): Date | null {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function normalizePhase(phase: string): string {
  return phase.toLowerCase();
}

function deriveRiskLevel(
  knowledge: ProductKnowledge,
  daysUntilSupportEnds: number | null
): RiskLevel {
  const phase = normalizePhase(knowledge.lifecycleStatus.currentPhase);
  const declared = knowledge.lifecycleStatus.urgency;

  if (
    phase.includes("end of life") ||
    phase.includes("eol") ||
    (daysUntilSupportEnds !== null && daysUntilSupportEnds <= 0)
  ) {
    return "critical";
  }

  if (phase.includes("extended")) {
    if (daysUntilSupportEnds !== null && daysUntilSupportEnds <= 180) {
      return "critical";
    }
    if (daysUntilSupportEnds !== null && daysUntilSupportEnds <= 365) {
      return "high";
    }
    return declared === "critical" ? "critical" : "high";
  }

  if (phase.includes("maintenance")) {
    if (daysUntilSupportEnds !== null && daysUntilSupportEnds <= 180) {
      return "high";
    }
    return declared === "high" || declared === "critical" ? declared : "medium";
  }

  if (phase.includes("full support")) {
    return declared === "low" ? "low" : "medium";
  }

  return declared;
}

function deriveUrgency(
  riskLevel: RiskLevel,
  daysUntilSupportEnds: number | null
): AssessmentUrgency {
  if (
    riskLevel === "critical" ||
    (daysUntilSupportEnds !== null && daysUntilSupportEnds <= 90)
  ) {
    return "immediate";
  }

  if (
    riskLevel === "high" ||
    (daysUntilSupportEnds !== null && daysUntilSupportEnds <= 180)
  ) {
    return "near_term";
  }

  if (
    riskLevel === "medium" ||
    (daysUntilSupportEnds !== null && daysUntilSupportEnds <= 365)
  ) {
    return "planned";
  }

  return "monitor";
}

function deriveSupportEligibility(
  knowledge: ProductKnowledge
): SupportEligibility {
  const phase = normalizePhase(knowledge.lifecycleStatus.currentPhase);
  const requiresPremium = /premium/i.test(
    knowledge.supportPolicy.subscriptionRequirement
  );

  let status: SupportEligibilityStatus = "unknown";
  let summary = knowledge.supportPolicy.summary;

  if (phase.includes("end of life") || phase.includes("eol")) {
    status = "ineligible";
    summary =
      "Product is past End-of-Life. Standard product support entitlements no longer apply.";
  } else if (phase.includes("extended")) {
    status = "limited";
    summary =
      knowledge.supportPolicy.summary ||
      "Extended Life provides limited support coverage. Confirm Premium entitlement with your account team.";
  } else if (phase.includes("maintenance") || phase.includes("full support")) {
    status = "eligible";
    summary = knowledge.supportPolicy.summary;
  }

  return {
    status,
    summary,
    requiresPremium,
    includedCount: knowledge.supportPolicy.included.length,
    unsupportedCount: knowledge.supportLimitations.unsupported.length,
  };
}

function deriveMigrationReadiness(
  knowledge: ProductKnowledge
): MigrationReadiness {
  const { migrationRecommendation, migrationSteps, customerActions } =
    knowledge;

  let score = 20;
  const enablers: string[] = [];
  const blockers: string[] = [...knowledge.supportLimitations.riskNotes];

  if (migrationRecommendation.recommendedPlatform) {
    score += 20;
    enablers.push(
      `Target platform defined: ${migrationRecommendation.recommendedPlatform}`
    );
  }

  if (migrationRecommendation.migrationTool) {
    score += 15;
    enablers.push(`Migration tool identified: ${migrationRecommendation.migrationTool}`);
  }

  if (migrationSteps.length >= 4) {
    score += 20;
    enablers.push(`${migrationSteps.length} documented migration steps available`);
  } else if (migrationSteps.length > 0) {
    score += 10;
    enablers.push("Partial migration playbook available");
  } else {
    blockers.push("No migration steps documented in product knowledge");
  }

  const highPriorityActions = customerActions.filter(
    (action) => action.priority === "high"
  ).length;

  if (highPriorityActions > 0) {
    score += 10;
    enablers.push(`${highPriorityActions} high-priority customer actions defined`);
  }

  if (migrationRecommendation.considerations.length > 0) {
    score += 5;
    blockers.push(
      ...migrationRecommendation.considerations.slice(0, 2).map(
        (item) => `Consideration: ${item}`
      )
    );
  }

  score = Math.max(0, Math.min(100, score));

  let level: MigrationReadinessLevel = "not_started";
  if (score >= 75) level = "ready";
  else if (score >= 55) level = "planning";
  else if (score >= 35) level = "planning";
  else level = "not_started";

  // Knowledge alone cannot confirm in-progress migrations; keep "planning"/"ready".
  const summary =
    level === "ready"
      ? "Migration guidance is complete enough to begin structured execution."
      : level === "planning"
        ? "Core migration guidance exists; complete readiness gaps before broad cutover."
        : "Migration planning has not reached a reusable readiness baseline.";

  return {
    score,
    level,
    recommendedPlatform: migrationRecommendation.recommendedPlatform,
    migrationTool: migrationRecommendation.migrationTool,
    summary,
    blockers: blockers.slice(0, 5),
    enablers: enablers.slice(0, 5),
  };
}

function deriveRecommendedActions(
  knowledge: ProductKnowledge,
  riskLevel: RiskLevel,
  daysUntilSupportEnds: number | null
): RecommendedAction[] {
  const fromKnowledge: RecommendedAction[] = knowledge.customerActions.map(
    (action, index) => ({
      id: `customer-${index + 1}`,
      priority: action.priority,
      title: action.title,
      description: action.description,
      source: "customer_action" as const,
    })
  );

  const engineActions: RecommendedAction[] = [];

  if (riskLevel === "critical" || riskLevel === "high") {
    engineActions.push({
      id: "engine-1",
      priority: "high",
      title: "Escalate lifecycle risk to account stakeholders",
      description:
        "Share the Extended Life / EOL timeline, residual support limits, and migration target with TAM and customer leadership.",
      source: "engine",
    });
  }

  if (daysUntilSupportEnds !== null && daysUntilSupportEnds <= 365) {
    engineActions.push({
      id: "engine-2",
      priority: daysUntilSupportEnds <= 180 ? "high" : "medium",
      title: "Lock a migration completion target before support ends",
      description: `Support window closes in approximately ${daysUntilSupportEnds} days. Align wave plans to finish before ${knowledge.lifecycleStatus.extendedLifeEnds}.`,
      source: "engine",
    });
  }

  const priorityWeight = { high: 0, medium: 1, low: 2 } as const;

  return [...engineActions, ...fromKnowledge]
    .sort((a, b) => priorityWeight[a.priority] - priorityWeight[b.priority])
    .slice(0, 6);
}

function buildSummary(input: {
  productName: string;
  currentPhase: string;
  riskLevel: RiskLevel;
  urgency: AssessmentUrgency;
  daysUntilSupportEnds: number | null;
  supportStatus: SupportEligibilityStatus;
  migrationLevel: MigrationReadinessLevel;
  recommendedPlatform: string;
}): string {
  const daysText =
    input.daysUntilSupportEnds === null
      ? "an undefined remaining support window"
      : input.daysUntilSupportEnds <= 0
        ? "no remaining Extended Life window"
        : `approximately ${input.daysUntilSupportEnds} days remaining until support ends`;

  return `${input.productName} is in ${input.currentPhase} with ${input.riskLevel} risk and ${input.urgency.replace("_", "-")} urgency (${daysText}). Support eligibility is ${input.supportStatus}. Migration readiness is ${input.migrationLevel.replace("_", " ")}; recommended destination is ${input.recommendedPlatform}.`;
}

/**
 * Generic Decision Engine: converts product knowledge into a standardized
 * lifecycle assessment usable by RHV today and RHEL/OpenShift/Satellite later.
 *
 * Prefer `assessProduct(productId)` from application code so knowledge is
 * resolved through KnowledgeService. `assessProductKnowledge` remains for
 * pure/unit usage when knowledge is already loaded.
 */
export function assessProductKnowledge(
  knowledge: ProductKnowledge,
  options: AssessProductOptions
): LifecycleAssessment {
  const asOf = options.asOf ?? new Date();
  const supportEnd = parseDate(knowledge.lifecycleStatus.extendedLifeEnds);
  const daysUntilSupportEnds = supportEnd
    ? daysBetween(asOf, supportEnd)
    : null;

  const riskLevel = deriveRiskLevel(knowledge, daysUntilSupportEnds);
  const urgency = deriveUrgency(riskLevel, daysUntilSupportEnds);
  const supportEligibility = deriveSupportEligibility(knowledge);
  const migrationReadiness = deriveMigrationReadiness(knowledge);
  const recommendedActions = deriveRecommendedActions(
    knowledge,
    riskLevel,
    daysUntilSupportEnds
  );

  return {
    productId: options.productId,
    productName: knowledge.productOverview.name,
    shortName: knowledge.productOverview.shortName,
    currentPhase: knowledge.lifecycleStatus.currentPhase,
    riskLevel,
    urgency,
    daysUntilSupportEnds,
    supportEligibility,
    migrationReadiness,
    recommendedActions,
    summary: buildSummary({
      productName: knowledge.productOverview.name,
      currentPhase: knowledge.lifecycleStatus.currentPhase,
      riskLevel,
      urgency,
      daysUntilSupportEnds,
      supportStatus: supportEligibility.status,
      migrationLevel: migrationReadiness.level,
      recommendedPlatform: migrationReadiness.recommendedPlatform,
    }),
    assessedAt: asOf.toISOString(),
  };
}

/**
 * Decision Engine entrypoint that resolves knowledge via KnowledgeService.
 */
export function assessProduct(
  productId: string,
  options?: Omit<AssessProductOptions, "productId">
): LifecycleAssessment | null {
  const knowledge = knowledgeService.getProductKnowledge(productId);
  if (!knowledge) {
    return null;
  }

  return assessProductKnowledge(knowledge, {
    productId,
    asOf: options?.asOf,
  });
}

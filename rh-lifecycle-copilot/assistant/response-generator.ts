import type {
  AssistantGeneratedResponse,
  AssistantRecommendation,
  AssistantStructuredSections,
  GroundedContext,
  GroundedGenerationInput,
  ResponseGenerator,
} from "@/assistant/types";

function mapRecommendations(
  context: GroundedContext
): AssistantRecommendation[] {
  return context.assessment.recommendedActions.slice(0, 4).map((action) => ({
    id: action.id,
    title: action.title,
    description: action.description,
    priority: action.priority,
  }));
}

function formatDays(days: number | null): string {
  if (days === null) return "an unknown remaining support window";
  if (days <= 0) return "no remaining Extended Life window";
  return `approximately ${days} days remaining until support ends`;
}

function relatedDocs(context: GroundedContext) {
  return context.knowledge.documentation.slice(0, 3).map((doc) => ({
    title: doc.title,
    description: doc.description,
    url: doc.url,
  }));
}

function nextSteps(context: GroundedContext): string[] {
  return context.assessment.recommendedActions
    .slice(0, 3)
    .map((action) => action.title);
}

function computeConfidence(context: GroundedContext): number {
  let score = 62;
  if (context.matchedFaq) score += 12;
  if (context.knowledge.aiContextNotes.samplePrompts.length > 0) score += 6;
  if (context.assessment.recommendedActions.length >= 3) score += 8;
  if (context.intent !== "general") score += 8;
  if (context.session && context.session.turns.length > 0) score += 4;
  return Math.max(40, Math.min(96, score));
}

function buildStructured(
  context: GroundedContext,
  summary: string,
  keyFacts: string[],
  recommendedAction: string,
  businessImpact: string
): AssistantStructuredSections {
  return {
    summary,
    keyFacts,
    recommendedAction,
    businessImpact,
    relatedDocumentation: relatedDocs(context),
    nextSteps: nextSteps(context),
  };
}

function generateSupportStructured(context: GroundedContext) {
  const { knowledge, assessment } = context;
  const summary = `${knowledge.productOverview.name} support eligibility is currently ${assessment.supportEligibility.status}.`;
  return buildStructured(
    context,
    summary,
    [
      knowledge.supportPolicy.summary,
      `Included: ${knowledge.supportPolicy.included.slice(0, 2).join("; ")}`,
      `Limitations: ${knowledge.supportLimitations.unsupported.slice(0, 2).join("; ")}`,
      assessment.supportEligibility.requiresPremium
        ? "Premium subscription required for Extended Life entitlements"
        : "Confirm subscription coverage with your account team",
    ],
    assessment.recommendedActions[0]?.title ??
      "Confirm entitlement and engage your TAM",
    `Operating without clarity on Extended Life coverage increases support and continuity risk before ${knowledge.lifecycleStatus.extendedLifeEnds}.`
  );
}

function generateLifecycleStructured(context: GroundedContext) {
  const { knowledge, assessment } = context;
  const status = knowledge.lifecycleStatus;
  const summary = `${knowledge.productOverview.shortName} is in ${status.currentPhase} with ${assessment.riskLevel} risk.`;
  return buildStructured(
    context,
    summary,
    [
      status.statusSummary,
      `Full support ended ${status.fullSupportEnded}`,
      `Extended life ends ${status.extendedLifeEnds} (${formatDays(assessment.daysUntilSupportEnds)})`,
      `Urgency: ${assessment.urgency.replace(/_/g, "-")}`,
    ],
    assessment.recommendedActions[0]?.title ??
      "Prioritize migration planning before Extended Life ends",
    `Delayed action against the ${status.extendedLifeEnds} milestone increases operational and compliance exposure.`
  );
}

function generateMigrationStructured(context: GroundedContext) {
  const { knowledge, assessment } = context;
  const recommendation = knowledge.migrationRecommendation;
  const summary = `Recommended destination for ${knowledge.productOverview.shortName} is ${recommendation.recommendedPlatform} using ${recommendation.migrationTool}.`;
  return buildStructured(
    context,
    summary,
    [
      recommendation.rationale,
      `Migration readiness ${assessment.migrationReadiness.score}/100 (${assessment.migrationReadiness.level.replace(/_/g, " ")})`,
      ...knowledge.migrationSteps
        .slice(0, 2)
        .map((step) => `${step.order}. ${step.title}`),
    ],
    `Begin structured migration toward ${recommendation.recommendedPlatform}`,
    `Staying on ${knowledge.productOverview.shortName} without an active migration plan concentrates support and business-continuity risk.`
  );
}

function generateRiskStructured(context: GroundedContext) {
  const { knowledge, assessment } = context;
  const summary = `Risk posture for ${knowledge.productOverview.name}: ${assessment.riskLevel} risk with ${assessment.urgency.replace(/_/g, "-")} urgency.`;
  return buildStructured(
    context,
    summary,
    [
      ...knowledge.supportLimitations.riskNotes.slice(0, 2),
      `Support eligibility: ${assessment.supportEligibility.status}`,
      `Migration readiness: ${assessment.migrationReadiness.score}/100`,
    ],
    assessment.recommendedActions[0]?.title ?? "Escalate migration planning",
    `Leadership should treat ${knowledge.lifecycleStatus.extendedLifeEnds} as a hard planning boundary for funding and delivery.`
  );
}

function generateFaqStructured(context: GroundedContext) {
  if (context.matchedFaq) {
    return buildStructured(
      context,
      context.matchedFaq.answer,
      [
        context.matchedFaq.question,
        `Assessed phase: ${context.assessment.currentPhase}`,
        context.assessment.summary,
      ],
      context.assessment.recommendedActions[0]?.title ??
        "Follow the Decision Engine recommended actions",
      "FAQ answers should be validated against current entitlement and migration plans."
    );
  }

  return buildStructured(
    context,
    "No exact FAQ match was found; closest knowledge topics are listed below.",
    context.knowledge.frequentlyAskedQuestions
      .slice(0, 3)
      .map((faq) => faq.question),
    "Ask a more specific lifecycle, support, or migration question",
    context.assessment.summary
  );
}

function generatePortfolioStructured(context: GroundedContext) {
  if (!context.portfolio) {
    return buildStructured(
      context,
      "Portfolio assessment data is unavailable right now.",
      [],
      "Reload portfolio assessment",
      "Portfolio-level prioritization cannot be computed without inventory context."
    );
  }

  const { health, items } = context.portfolio;
  const topRisks = items
    .filter(
      (item) => item.riskLevel === "critical" || item.riskLevel === "high"
    )
    .slice(0, 3)
    .map(
      (item) =>
        `${item.item.productName} ${item.item.version} (${item.riskLevel})`
    );

  return buildStructured(
    context,
    `Portfolio health is ${health.label.replace(/_/g, " ")} with score ${health.score}/100.`,
    [health.summary, ...topRisks],
    topRisks[0]
      ? `Prioritize remediation for ${topRisks[0]}`
      : "Continue monitoring portfolio health",
    `${context.knowledge.productOverview.shortName} remains a focal point: ${context.assessment.summary}`
  );
}

function generateGeneralStructured(context: GroundedContext) {
  if (context.matchedFaq) {
    return generateFaqStructured(context);
  }

  return buildStructured(
    context,
    `Grounded guidance for ${context.knowledge.productOverview.name}.`,
    [
      context.assessment.summary,
      `Phase: ${context.assessment.currentPhase}`,
      `Risk: ${context.assessment.riskLevel}`,
    ],
    context.assessment.recommendedActions[0]?.title ??
      "Review lifecycle status and migration options",
    "Use follow-up questions to deepen support, migration, risk, or portfolio guidance."
  );
}

function intentSources(context: GroundedContext): string[] {
  const sources = [
    "KnowledgeService",
    "Decision Engine",
    `${context.knowledge.productOverview.shortName} product knowledge`,
  ];

  if (context.matchedFaq) sources.push("FAQ knowledge");
  if (context.portfolio) sources.push("Portfolio Assessment");
  if (context.session && context.session.turns.length > 0) {
    sources.push("Session context");
  }
  return sources;
}

function structuredForIntent(
  context: GroundedContext
): AssistantStructuredSections {
  switch (context.intent) {
    case "support_eligibility":
      return generateSupportStructured(context);
    case "lifecycle_status":
      return generateLifecycleStructured(context);
    case "migration_guidance":
      return generateMigrationStructured(context);
    case "risks":
      return generateRiskStructured(context);
    case "faq":
      return generateFaqStructured(context);
    case "portfolio_recommendations":
      return generatePortfolioStructured(context);
    default:
      return generateGeneralStructured(context);
  }
}

/**
 * Deterministic response generator.
 * Replace this class with an OpenAI/Azure implementation later — keep the same interface.
 */
export class MockResponseGenerator implements ResponseGenerator {
  generate(input: GroundedGenerationInput): AssistantGeneratedResponse {
    const { context } = input;
    const structured = structuredForIntent(context);

    return {
      content: structured.summary,
      intent: context.intent,
      recommendations: mapRecommendations(context),
      sources: intentSources(context),
      confidence: computeConfidence(context),
      structured,
    };
  }
}

export const mockResponseGenerator = new MockResponseGenerator();

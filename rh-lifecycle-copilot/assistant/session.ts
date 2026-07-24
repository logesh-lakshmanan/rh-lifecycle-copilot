import type {
  AssistantChatMessage,
  AssistantSessionContext,
  AssistantSuggestionCard,
  ConversationSessionSummary,
  ConversationTurnMemory,
  LifecycleIntent,
  SessionActivityEvent,
} from "@/assistant/types";
import { assessProduct } from "@/knowledge/engine/decision-engine";
import { knowledgeService } from "@/knowledge/services/knowledge-service";

function createId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function nowLabel(): string {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date());
}

/**
 * Bind follow-up questions to the active product when the user omits the name.
 */
export function resolveQuestionWithProductContext(
  question: string,
  productId: string
): { resolvedQuestion: string; usedProductContext: boolean } {
  const knowledge = knowledgeService.getProductKnowledge(productId);
  const shortName = knowledge?.productOverview.shortName ?? productId;
  const fullName = knowledge?.productOverview.name ?? productId;
  const normalized = question.toLowerCase();

  const mentionsProduct =
    normalized.includes(shortName.toLowerCase()) ||
    normalized.includes(fullName.toLowerCase()) ||
    normalized.includes(productId.toLowerCase());

  if (mentionsProduct) {
    return { resolvedQuestion: question, usedProductContext: false };
  }

  return {
    resolvedQuestion: `${question} (regarding ${shortName})`,
    usedProductContext: true,
  };
}

export function appendSessionTurn(
  session: AssistantSessionContext,
  turn: ConversationTurnMemory
): AssistantSessionContext {
  return {
    activeProductId: turn.productId,
    turns: [...session.turns, turn].slice(-12),
  };
}

export function createSessionContext(
  productId: string
): AssistantSessionContext {
  return {
    activeProductId: productId,
    turns: [],
  };
}

/**
 * Dynamic suggestions based on active product + prior intents/questions.
 */
export function getDynamicSuggestionCards(
  productId: string,
  session: AssistantSessionContext
): AssistantSuggestionCard[] {
  const knowledge = knowledgeService.getProductKnowledge(productId);
  const name = knowledge?.productOverview.shortName ?? "this product";
  const successor =
    knowledge?.productOverview.successorPlatform ?? "the recommended platform";
  const asked = new Set(
    session.turns
      .filter((turn) => turn.productId === productId)
      .map((turn) => turn.intent)
  );
  const lastIntent = [...session.turns]
    .reverse()
    .find((turn) => turn.productId === productId)?.intent;

  const candidates: Array<{
    card: AssistantSuggestionCard;
    intent: LifecycleIntent;
    boost: number;
  }> = [
    {
      intent: "support_eligibility",
      boost: asked.has("support_eligibility") ? -1 : 1,
      card: {
        id: "support-eligibility",
        title: "Support Eligibility",
        description: `Confirm whether ${name} remains eligible for support.`,
        prompt: "Are we still eligible for support?",
      },
    },
    {
      intent: "migration_guidance",
      boost:
        lastIntent === "migration_guidance" || lastIntent === "risks" ? 3 : 1,
      card: {
        id: "migration-planning",
        title: "Migration Planning",
        description: `Review the path toward ${successor}.`,
        prompt: "What migration path do you recommend?",
      },
    },
    {
      intent: "lifecycle_status",
      boost: asked.has("lifecycle_status") ? 0 : 2,
      card: {
        id: "lifecycle-timeline",
        title: "Lifecycle Timeline",
        description: "Current phase, milestones, and remaining support window.",
        prompt: "What is the current lifecycle status and timeline?",
      },
    },
    {
      intent: "risks",
      boost: lastIntent === "lifecycle_status" ? 3 : 1,
      card: {
        id: "risk-brief",
        title: "Risk Briefing",
        description: "Leadership-ready risk and urgency summary.",
        prompt: "What risks should leadership know about?",
      },
    },
    {
      intent: "migration_guidance",
      boost: lastIntent === "migration_guidance" ? 2 : 0,
      card: {
        id: "compare-products",
        title: "Compare Platforms",
        description: `Compare ${name} with ${successor}.`,
        prompt: `How does this compare to ${successor} for migration planning?`,
      },
    },
    {
      intent: "portfolio_recommendations",
      boost: asked.has("portfolio_recommendations") ? -1 : 1,
      card: {
        id: "portfolio-summary",
        title: "Portfolio Summary",
        description: "Cross-product portfolio health and priorities.",
        prompt: "What does the portfolio assessment recommend?",
      },
    },
    {
      intent: "general",
      boost: session.turns.length >= 2 ? 3 : 0,
      card: {
        id: "escalation-path",
        title: "Who Should We Engage?",
        description: "Recommended Red Hat team for the next conversation.",
        prompt: "Which Red Hat team should we engage next?",
      },
    },
    {
      intent: "migration_guidance",
      boost: lastIntent === "migration_guidance" ? 4 : 0,
      card: {
        id: "pilot-scope",
        title: "Pilot Scope",
        description: "Define a low-risk pilot set for migration validation.",
        prompt: "What should we include in a migration pilot?",
      },
    },
    {
      intent: "risks",
      boost:
        lastIntent === "risks" || lastIntent === "migration_guidance" ? 3 : 1,
      card: {
        id: "business-impact",
        title: "Business Impact",
        description: "Support, security, and continuity implications.",
        prompt: "What is the business impact of staying versus migrating?",
      },
    },
  ];

  return candidates
    .map((entry) => ({
      ...entry,
      score:
        entry.boost +
        (asked.has(entry.intent) ? -2 : 1) +
        (entry.intent === lastIntent ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map((entry) => entry.card);
}

export function buildConversationSessionSummary(
  productId: string,
  messages: AssistantChatMessage[]
): ConversationSessionSummary | null {
  const knowledge = knowledgeService.getProductKnowledge(productId);
  const assessment = assessProduct(productId);
  if (!knowledge || !assessment) return null;

  const topicsCovered = Array.from(
    new Set(
      messages
        .filter((message) => message.role === "assistant" && message.intent)
        .map((message) => message.intent as LifecycleIntent)
    )
  );

  const recommendations = assessment.recommendedActions
    .slice(0, 3)
    .map((action) => action.title);

  const risks = [
    `${assessment.riskLevel} overall risk (${assessment.urgency.replace(/_/g, "-")} urgency)`,
    ...knowledge.supportLimitations.riskNotes.slice(0, 2),
  ];

  const narrative = [
    `Session focus: ${knowledge.productOverview.name} (${assessment.currentPhase}).`,
    `Lifecycle status: ${knowledge.lifecycleStatus.statusSummary}`,
    `Primary recommendation: ${recommendations[0] ?? knowledge.migrationRecommendation.rationale}`,
    `Escalation: ${knowledge.supportPolicy.contactGuidance}`,
    topicsCovered.length > 0
      ? `Topics covered: ${topicsCovered.map((topic) => topic.replace(/_/g, " ")).join(", ")}.`
      : "No grounded topics covered yet.",
  ].join(" ");

  return {
    productId,
    productName: knowledge.productOverview.name,
    lifecycleStatus: `${assessment.currentPhase} · support ends ${knowledge.lifecycleStatus.extendedLifeEnds}`,
    risks,
    recommendations,
    escalationGuidance: knowledge.supportPolicy.contactGuidance,
    topicsCovered,
    narrative,
  };
}

export function buildSessionActivity(
  productId: string,
  messages: AssistantChatMessage[],
  session: AssistantSessionContext
): SessionActivityEvent[] {
  const knowledge = knowledgeService.getProductKnowledge(productId);
  const events: SessionActivityEvent[] = [
    {
      id: createId("activity"),
      type: "product_context",
      label: "Product context",
      detail: knowledge?.productOverview.name ?? productId,
      timestamp: nowLabel(),
    },
  ];

  for (const turn of session.turns.slice(-6)) {
    events.push({
      id: createId("activity"),
      type: "user_question",
      label: "Question",
      detail: turn.question,
      timestamp: nowLabel(),
    });
    events.push({
      id: createId("activity"),
      type: "intent_classified",
      label: "Intent",
      detail: turn.intent.replace(/_/g, " "),
      timestamp: nowLabel(),
    });
  }

  const lastAssistant = [...messages]
    .reverse()
    .find(
      (message) => message.role === "assistant" && !message.isContextNotice
    );
  if (lastAssistant) {
    events.push({
      id: createId("activity"),
      type: "response_generated",
      label: "Response",
      detail: `Confidence ${lastAssistant.confidence ?? "—"}% · ${(lastAssistant.sources ?? []).slice(0, 2).join(", ") || "grounded sources"}`,
      timestamp: lastAssistant.timestamp,
    });
  }

  if (session.turns.length > 0) {
    events.push({
      id: createId("activity"),
      type: "summary_updated",
      label: "Session summary",
      detail: `${session.turns.length} grounded turn${session.turns.length === 1 ? "" : "s"} remembered`,
      timestamp: nowLabel(),
    });
  }

  return events.slice(-12);
}

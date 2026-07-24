import { buildGroundedContext } from "@/assistant/build-context";
import { classifyLifecycleIntent } from "@/assistant/classify-intent";
import { mockResponseGenerator } from "@/assistant/response-generator";
import {
  appendSessionTurn,
  createSessionContext,
  getDynamicSuggestionCards,
  resolveQuestionWithProductContext,
} from "@/assistant/session";
import type {
  AssistantChatMessage,
  AssistantGeneratedResponse,
  AssistantGuidanceSections,
  AssistantSessionContext,
  AssistantSuggestionCard,
  GroundedContext,
  ResponseGenerator,
} from "@/assistant/types";
import { knowledgeService } from "@/knowledge/services/knowledge-service";

export interface ProcessQuestionOptions {
  productId: string;
  question: string;
  /**
   * Persistent conversation memory for follow-ups and dynamic suggestions.
   */
  session?: AssistantSessionContext;
  /**
   * Optional generator override for tests or future LLM providers.
   */
  generator?: ResponseGenerator;
}

export interface OrchestratedAssistantTurn {
  userMessage: AssistantChatMessage;
  assistantMessage: AssistantChatMessage;
  response: AssistantGeneratedResponse;
  session: AssistantSessionContext;
  usedProductContext: boolean;
}

function nowLabel(): string {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date());
}

function createId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function buildGuidanceSections(
  context: GroundedContext
): AssistantGuidanceSections {
  const { knowledge, assessment } = context;

  return {
    whyThisRecommendation: [
      assessment.summary,
      knowledge.migrationRecommendation.rationale,
      knowledge.aiContextNotes.mustEmphasize.slice(0, 2).join(" "),
    ]
      .filter(Boolean)
      .join(" "),
    supportingPolicy: [
      knowledge.supportPolicy.summary,
      knowledge.supportPolicy.subscriptionRequirement,
      ...knowledge.supportPolicy.included.slice(0, 2),
      knowledge.supportLimitations.summary,
      ...knowledge.supportLimitations.unsupported.slice(0, 2),
    ].filter(Boolean),
    recommendedNextActions: assessment.recommendedActions.slice(0, 4).map(
      (action) => ({
        id: action.id,
        title: action.title,
        description: action.description,
        priority: action.priority,
      })
    ),
    relatedDocumentation: knowledge.documentation.slice(0, 4).map((doc) => ({
      title: doc.title,
      description: doc.description,
      url: doc.url,
    })),
  };
}

function toAssistantMessage(
  response: AssistantGeneratedResponse,
  productId: string
): AssistantChatMessage {
  return {
    id: createId("assistant"),
    role: "assistant",
    content: response.content,
    timestamp: nowLabel(),
    intent: response.intent,
    recommendations: response.recommendations,
    sources: response.sources,
    confidence: response.confidence,
    structured: response.structured,
    guidance: response.guidance,
    productId,
  };
}

/**
 * Grounded assistant orchestration:
 * 1) resolve product context for follow-ups
 * 2) classify intent
 * 3) retrieve KnowledgeService + Decision Engine context
 * 4) generate structured response (mock today, LLM-swappable later)
 */
export function processLifecycleQuestion(
  options: ProcessQuestionOptions
): OrchestratedAssistantTurn {
  const question = options.question.trim();
  const generator = options.generator ?? mockResponseGenerator;
  const session =
    options.session ?? createSessionContext(options.productId);

  const userMessage: AssistantChatMessage = {
    id: createId("user"),
    role: "user",
    content: question,
    timestamp: nowLabel(),
    productId: options.productId,
  };

  if (!question) {
    const emptyResponse: AssistantGeneratedResponse = {
      content: "Please enter a lifecycle question to continue.",
      intent: "general",
      recommendations: [],
      sources: ["Orchestrator"],
      confidence: 20,
    };

    return {
      userMessage,
      assistantMessage: toAssistantMessage(emptyResponse, options.productId),
      response: emptyResponse,
      session,
      usedProductContext: false,
    };
  }

  const { resolvedQuestion, usedProductContext } =
    resolveQuestionWithProductContext(question, options.productId);
  const intent = classifyLifecycleIntent(resolvedQuestion);
  const context = buildGroundedContext(
    resolvedQuestion,
    options.productId,
    intent,
    {
      originalQuestion: question,
      session: {
        ...session,
        activeProductId: options.productId,
      },
    }
  );

  if (!context) {
    const missing: AssistantGeneratedResponse = {
      content: `I could not load grounded knowledge for product "${options.productId}". Select a registered product and try again.`,
      intent,
      recommendations: [],
      sources: ["KnowledgeService"],
      confidence: 15,
    };

    return {
      userMessage,
      assistantMessage: toAssistantMessage(missing, options.productId),
      response: missing,
      session,
      usedProductContext,
    };
  }

  const response = generator.generate({ context });
  const enriched: AssistantGeneratedResponse = {
    ...response,
    guidance: buildGuidanceSections(context),
  };

  const nextSession = appendSessionTurn(session, {
    question,
    intent: enriched.intent,
    productId: options.productId,
  });

  return {
    userMessage,
    assistantMessage: toAssistantMessage(enriched, options.productId),
    response: enriched,
    session: nextSession,
    usedProductContext,
  };
}

export function getAssistantSuggestions(productId: string): string[] {
  return getAssistantSuggestionCards(productId).map((card) => card.prompt);
}

/** @deprecated Prefer getDynamicSuggestionCards with session memory. */
export function getAssistantSuggestionCards(
  productId: string
): AssistantSuggestionCard[] {
  return getDynamicSuggestionCards(productId, createSessionContext(productId));
}

export function createAssistantWelcome(
  productId: string
): AssistantChatMessage {
  const knowledge = knowledgeService.getProductKnowledge(productId);
  const name = knowledge?.productOverview.name ?? "this product";

  return {
    id: createId("assistant"),
    role: "assistant",
    content: `I am the grounded Lifecycle Assistant for ${name}. Ask about support eligibility, lifecycle status, migration guidance, risks, FAQs, or portfolio recommendations. Follow-ups automatically stay in this product context.`,
    timestamp: nowLabel(),
    intent: "general",
    recommendations: [],
    sources: ["KnowledgeService", "Decision Engine"],
    confidence: 70,
    productId,
    structured: {
      summary: `Ready to advise on ${name} using KnowledgeService and the Decision Engine.`,
      keyFacts: [
        "Follow-up questions inherit the selected product context",
        "Answers are structured for executive and TAM review",
        "Session memory powers dynamic suggestions and summaries",
      ],
      recommendedAction: "Ask a lifecycle, support, migration, or risk question",
      businessImpact:
        "Using grounded guidance early reduces late-stage migration and support risk.",
      relatedDocumentation: (knowledge?.documentation ?? [])
        .slice(0, 2)
        .map((doc) => ({
          title: doc.title,
          description: doc.description,
          url: doc.url,
        })),
      nextSteps: [
        "Select a suggested question or ask your own",
        "Review structured sections in each answer",
        "Use the session summary for leadership handoff",
      ],
    },
  };
}

export function createProductContextNotice(
  productId: string
): AssistantChatMessage {
  const knowledge = knowledgeService.getProductKnowledge(productId);
  const name = knowledge?.productOverview.name ?? productId;

  return {
    id: createId("context"),
    role: "assistant",
    content: `Product context updated to ${name}. Follow-up questions will use this product's knowledge and Decision Engine assessment without requiring you to repeat the product name.`,
    timestamp: nowLabel(),
    isContextNotice: true,
    sources: ["Session context"],
    productId,
  };
}

export {
  buildConversationSessionSummary,
  buildSessionActivity,
  createSessionContext,
  getDynamicSuggestionCards,
} from "@/assistant/session";

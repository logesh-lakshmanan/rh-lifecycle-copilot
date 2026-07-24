import type { LifecycleAssessment } from "@/knowledge/types/assessment";
import type {
  FaqItem,
  ProductKnowledge,
} from "@/knowledge/types/product-knowledge";
import type { PortfolioAssessmentResult } from "@/knowledge/engine/portfolio-assessment";

export type LifecycleIntent =
  | "support_eligibility"
  | "lifecycle_status"
  | "migration_guidance"
  | "risks"
  | "faq"
  | "portfolio_recommendations"
  | "general";

export interface AssistantRecommendation {
  id: string;
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
}

/** Display-only sections assembled from already-retrieved grounded context. */
export interface AssistantGuidanceSections {
  whyThisRecommendation: string;
  supportingPolicy: string[];
  recommendedNextActions: AssistantRecommendation[];
  relatedDocumentation: Array<{
    title: string;
    description: string;
    url: string;
  }>;
}

/**
 * Structured assistant answer contract.
 * Future LLM providers should fill this shape instead of free-form prose only.
 */
export interface AssistantStructuredSections {
  summary: string;
  keyFacts: string[];
  recommendedAction: string;
  businessImpact: string;
  relatedDocumentation: Array<{
    title: string;
    description: string;
    url: string;
  }>;
  nextSteps: string[];
}

export interface AssistantSuggestionCard {
  id: string;
  title: string;
  description: string;
  prompt: string;
}

export interface ConversationTurnMemory {
  question: string;
  intent: LifecycleIntent;
  productId: string;
}

/**
 * Persistent session context for follow-ups and dynamic suggestions.
 * LLM-ready: pass this object into future chat completions as system state.
 */
export interface AssistantSessionContext {
  activeProductId: string;
  turns: ConversationTurnMemory[];
}

export interface GroundedContext {
  productId: string;
  intent: LifecycleIntent;
  question: string;
  /** Original user text before product-context resolution. */
  originalQuestion: string;
  knowledge: ProductKnowledge;
  assessment: LifecycleAssessment;
  matchedFaq: FaqItem | null;
  portfolio: PortfolioAssessmentResult | null;
  session?: AssistantSessionContext;
}

/**
 * Structured payload passed to response generators.
 * Future LLM providers should consume this same contract.
 */
export interface GroundedGenerationInput {
  context: GroundedContext;
}

export interface AssistantGeneratedResponse {
  content: string;
  intent: LifecycleIntent;
  recommendations: AssistantRecommendation[];
  sources: string[];
  confidence: number;
  structured?: AssistantStructuredSections;
  guidance?: AssistantGuidanceSections;
}

export type SessionActivityType =
  | "product_context"
  | "user_question"
  | "intent_classified"
  | "response_generated"
  | "summary_updated";

export interface SessionActivityEvent {
  id: string;
  type: SessionActivityType;
  label: string;
  detail: string;
  timestamp: string;
}

export interface ConversationSessionSummary {
  productId: string;
  productName: string;
  lifecycleStatus: string;
  risks: string[];
  recommendations: string[];
  escalationGuidance: string;
  topicsCovered: LifecycleIntent[];
  narrative: string;
}

export interface AssistantChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  intent?: LifecycleIntent;
  recommendations?: AssistantRecommendation[];
  sources?: string[];
  confidence?: number;
  structured?: AssistantStructuredSections;
  guidance?: AssistantGuidanceSections;
  productId?: string;
  /** Soft context notice (e.g. product switch) — not an AI answer. */
  isContextNotice?: boolean;
}

/**
 * Swap this interface implementation to integrate OpenAI / Azure OpenAI later.
 * Orchestration (classify → retrieve → assess) should remain unchanged.
 */
export interface ResponseGenerator {
  generate(input: GroundedGenerationInput): AssistantGeneratedResponse;
}

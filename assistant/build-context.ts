import { assessCustomerInventory } from "@/knowledge/engine/portfolio-assessment";
import { assessProduct } from "@/knowledge/engine/decision-engine";
import { mockCustomerInventory } from "@/knowledge/inventory/mock-portfolio";
import { knowledgeService } from "@/knowledge/services/knowledge-service";
import type { FaqItem } from "@/knowledge/types/product-knowledge";
import type {
  AssistantSessionContext,
  GroundedContext,
  LifecycleIntent,
} from "@/assistant/types";

function findMatchingFaq(
  question: string,
  faqs: FaqItem[]
): FaqItem | null {
  const normalized = question.toLowerCase();
  const scored = faqs
    .map((faq) => {
      const haystack = `${faq.question} ${faq.answer}`.toLowerCase();
      const overlap = normalized
        .split(/\W+/)
        .filter((token) => token.length > 3 && haystack.includes(token)).length;
      return { faq, overlap };
    })
    .sort((a, b) => b.overlap - a.overlap);

  if (!scored[0] || scored[0].overlap < 2) {
    return null;
  }

  return scored[0].faq;
}

export interface BuildGroundedContextOptions {
  question: string;
  originalQuestion: string;
  productId: string;
  intent: LifecycleIntent;
  session?: AssistantSessionContext;
}

/**
 * Build grounded context from KnowledgeService + Decision Engine.
 */
export function buildGroundedContext(
  question: string,
  productId: string,
  intent: LifecycleIntent,
  options?: Partial<BuildGroundedContextOptions>
): GroundedContext | null {
  const knowledge = knowledgeService.getProductKnowledge(productId);
  const assessment = assessProduct(productId);

  if (!knowledge || !assessment) {
    return null;
  }

  const matchedFaq = findMatchingFaq(
    question,
    knowledge.frequentlyAskedQuestions
  );

  const portfolio =
    intent === "portfolio_recommendations"
      ? assessCustomerInventory(mockCustomerInventory)
      : null;

  return {
    productId,
    intent,
    question,
    originalQuestion: options?.originalQuestion ?? question,
    knowledge,
    assessment,
    matchedFaq,
    portfolio,
    session: options?.session,
  };
}

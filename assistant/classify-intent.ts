import type { LifecycleIntent } from "@/assistant/types";

const INTENT_PATTERNS: Array<{
  intent: LifecycleIntent;
  patterns: RegExp[];
}> = [
  {
    intent: "support_eligibility",
    patterns: [
      /support/i,
      /eligib/i,
      /premium/i,
      /entitle/i,
      /what.*(include|covered)/i,
      /extended life.*(include|exclude)/i,
    ],
  },
  {
    intent: "lifecycle_status",
    patterns: [
      /lifecycle/i,
      /\beol\b/i,
      /end[- ]of[- ]life/i,
      /phase/i,
      /when.*(end|expire|support ends)/i,
      /status/i,
      /timeline/i,
    ],
  },
  {
    intent: "migration_guidance",
    patterns: [
      /migrat/i,
      /mtv/i,
      /openshift virtualization/i,
      /how.*(move|upgrade|transition)/i,
      /target platform/i,
      /cutover/i,
    ],
  },
  {
    intent: "risks",
    patterns: [
      /risk/i,
      /urgent/i,
      /leadership/i,
      /exposure/i,
      /critical/i,
      /compliance/i,
    ],
  },
  {
    intent: "faq",
    patterns: [
      /\bfaq\b/i,
      /frequently asked/i,
      /can we (still|continue)/i,
      /what if/i,
      /is .+ still supported/i,
    ],
  },
  {
    intent: "portfolio_recommendations",
    patterns: [
      /portfolio/i,
      /inventory/i,
      /across products/i,
      /estate/i,
      /all products/i,
      /customer inventory/i,
    ],
  },
];

/**
 * Deterministic lifecycle intent classifier.
 * Kept pure so it can later be replaced/augmented by an LLM classifier.
 */
export function classifyLifecycleIntent(question: string): LifecycleIntent {
  const trimmed = question.trim();
  if (!trimmed) return "general";

  for (const candidate of INTENT_PATTERNS) {
    if (candidate.patterns.some((pattern) => pattern.test(trimmed))) {
      return candidate.intent;
    }
  }

  return "general";
}

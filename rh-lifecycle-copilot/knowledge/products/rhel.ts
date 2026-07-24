import { createProductKnowledge } from "@/knowledge/products/create-product-knowledge";
import type { ProductKnowledge } from "@/knowledge/types/product-knowledge";

/**
 * Placeholder RHEL knowledge module.
 * Follows the shared ProductKnowledge schema. Expand editorial content later
 * without changing KnowledgeService, Decision Engine, or Copilot logic.
 */
export const rhelKnowledge: ProductKnowledge = createProductKnowledge({
  name: "Red Hat Enterprise Linux",
  shortName: "RHEL",
  versionsInScope: ["RHEL 7", "RHEL 8", "RHEL 9"],
  description:
    "PLACEHOLDER: High-level RHEL lifecycle knowledge stub for multi-product platform readiness.",
  primaryUseCases: [
    "Enterprise server operating system",
    "Application runtime platform",
  ],
  successorPlatform: "RHEL 9",
  migrationTool: "Leapp (placeholder)",
  currentPhase: "Extended Life Phase",
  fullSupportEnded: "2024-06-30",
  extendedLifeEnds: "2028-06-30",
  statusSummary:
    "PLACEHOLDER: RHEL older majors may be in Extended Life. Replace with validated lifecycle content.",
  urgency: "high",
  supportSummary:
    "PLACEHOLDER: Confirm subscription and support terms with official RHEL lifecycle documentation.",
  included: ["Placeholder support inclusions"],
  unsupported: ["Placeholder unsupported capabilities"],
  limited: ["Placeholder limited capabilities"],
  riskNotes: ["Placeholder risk note — validate before customer use"],
  migrationRationale:
    "PLACEHOLDER: Standardize on a supported RHEL major version.",
  benefits: ["Placeholder benefit"],
  considerations: ["Placeholder consideration"],
  actions: [
    {
      priority: "high",
      title: "Expand RHEL knowledge module",
      description:
        "Replace placeholder content with validated lifecycle, support, and migration guidance.",
    },
  ],
});

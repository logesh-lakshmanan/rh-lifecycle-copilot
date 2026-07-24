import { createProductKnowledge } from "@/knowledge/products/create-product-knowledge";
import type { ProductKnowledge } from "@/knowledge/types/product-knowledge";

/**
 * Placeholder Satellite knowledge module.
 * Same schema as RHV reference product — expand without touching business logic.
 */
export const satelliteKnowledge: ProductKnowledge = createProductKnowledge({
  name: "Red Hat Satellite",
  shortName: "Satellite",
  versionsInScope: ["Satellite 6.13", "Satellite 6.14", "Satellite 6.15"],
  description:
    "PLACEHOLDER: Satellite lifecycle knowledge stub for multi-product platform readiness.",
  primaryUseCases: ["Patch and content management", "Provisioning workflows"],
  successorPlatform: "Satellite 6.15+",
  migrationTool: "Satellite upgrade path (placeholder)",
  currentPhase: "Maintenance Support",
  fullSupportEnded: "2025-05-31",
  extendedLifeEnds: "2025-12-15",
  statusSummary:
    "PLACEHOLDER: Older Satellite minors may be nearing maintenance end. Replace with validated content.",
  urgency: "medium",
  supportSummary:
    "PLACEHOLDER: Confirm Satellite support windows with official lifecycle documentation.",
  included: ["Placeholder support inclusions"],
  unsupported: ["Placeholder unsupported capabilities"],
  limited: ["Placeholder limited capabilities"],
  riskNotes: ["Placeholder risk note — validate before customer use"],
  migrationRationale:
    "PLACEHOLDER: Upgrade Satellite to a supported release aligned with RHEL operations.",
  benefits: ["Placeholder benefit"],
  considerations: ["Placeholder consideration"],
  actions: [
    {
      priority: "high",
      title: "Expand Satellite knowledge module",
      description:
        "Replace placeholder content with validated lifecycle, support, and upgrade guidance.",
    },
  ],
});

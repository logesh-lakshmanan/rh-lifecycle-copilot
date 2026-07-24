import { createProductKnowledge } from "@/knowledge/products/create-product-knowledge";
import type { ProductKnowledge } from "@/knowledge/types/product-knowledge";

/**
 * Placeholder OpenShift knowledge module.
 * Same schema as RHV reference product — expand without touching business logic.
 */
export const openshiftKnowledge: ProductKnowledge = createProductKnowledge({
  name: "Red Hat OpenShift Container Platform",
  shortName: "OpenShift",
  versionsInScope: ["OCP 4.12", "OCP 4.14", "OCP 4.16"],
  description:
    "PLACEHOLDER: OpenShift lifecycle knowledge stub for multi-product platform readiness.",
  primaryUseCases: ["Container platform", "Application modernization"],
  successorPlatform: "OpenShift 4.16+",
  migrationTool: "OpenShift update tooling (placeholder)",
  currentPhase: "Maintenance Support",
  fullSupportEnded: "2025-01-17",
  extendedLifeEnds: "2025-07-17",
  statusSummary:
    "PLACEHOLDER: Older OpenShift minors may be in Maintenance Support. Replace with validated content.",
  urgency: "high",
  supportSummary:
    "PLACEHOLDER: Confirm channel support windows with official OpenShift lifecycle documentation.",
  included: ["Placeholder support inclusions"],
  unsupported: ["Placeholder unsupported capabilities"],
  limited: ["Placeholder limited capabilities"],
  riskNotes: ["Placeholder risk note — validate before customer use"],
  migrationRationale:
    "PLACEHOLDER: Move clusters onto a currently supported OpenShift channel.",
  benefits: ["Placeholder benefit"],
  considerations: ["Placeholder consideration"],
  actions: [
    {
      priority: "high",
      title: "Expand OpenShift knowledge module",
      description:
        "Replace placeholder content with validated lifecycle, support, and upgrade guidance.",
    },
  ],
});

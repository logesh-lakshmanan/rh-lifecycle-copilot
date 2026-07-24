import type { ProductKnowledge } from "@/knowledge/types/product-knowledge";

/**
 * Lightweight ProductKnowledge builder for products that do not yet have a
 * full editorial knowledge module. Keeps Decision Engine input consistent.
 */
export function createProductKnowledge(input: {
  name: string;
  shortName: string;
  versionsInScope: string[];
  description: string;
  primaryUseCases: string[];
  successorPlatform: string;
  migrationTool: string;
  currentPhase: string;
  fullSupportEnded: string;
  extendedLifeEnds: string;
  statusSummary: string;
  urgency: ProductKnowledge["lifecycleStatus"]["urgency"];
  supportSummary: string;
  included: string[];
  unsupported: string[];
  limited: string[];
  riskNotes: string[];
  migrationRationale: string;
  benefits: string[];
  considerations: string[];
  actions: ProductKnowledge["customerActions"];
}): ProductKnowledge {
  return {
    productOverview: {
      name: input.name,
      shortName: input.shortName,
      versionsInScope: input.versionsInScope,
      description: input.description,
      primaryUseCases: input.primaryUseCases,
      successorPlatform: input.successorPlatform,
      migrationTool: input.migrationTool,
    },
    lifecycleStatus: {
      currentPhase: input.currentPhase,
      fullSupportEnded: input.fullSupportEnded,
      extendedLifeEnds: input.extendedLifeEnds,
      statusSummary: input.statusSummary,
      urgency: input.urgency,
      keyMilestones: [
        {
          date: input.fullSupportEnded,
          label: "Full Support Ends",
          description: "Standard full support window closes.",
        },
        {
          date: input.extendedLifeEnds,
          label: "Support Window Ends",
          description: "Extended or maintenance support window closes.",
        },
      ],
    },
    supportPolicy: {
      summary: input.supportSummary,
      included: input.included,
      subscriptionRequirement:
        "Active Red Hat subscription covering this product is required.",
      contactGuidance:
        "Engage your Technical Account Manager or Red Hat Support for account-specific guidance.",
    },
    supportLimitations: {
      summary:
        "Support coverage narrows as the product approaches End-of-Life. Treat remaining time as a migration window.",
      unsupported: input.unsupported,
      limited: input.limited,
      riskNotes: input.riskNotes,
    },
    migrationRecommendation: {
      recommendedPlatform: input.successorPlatform,
      migrationTool: input.migrationTool,
      rationale: input.migrationRationale,
      benefits: input.benefits,
      considerations: input.considerations,
    },
    migrationSteps: [
      {
        order: 1,
        title: "Inventory and assess",
        description: "Confirm versions, dependencies, and business criticality.",
      },
      {
        order: 2,
        title: "Define target architecture",
        description: `Design the path to ${input.successorPlatform}.`,
      },
      {
        order: 3,
        title: "Pilot migration",
        description: "Validate tooling and acceptance criteria on a low-risk subset.",
      },
      {
        order: 4,
        title: "Execute and retire",
        description: "Migrate in waves and decommission unsupported estates.",
      },
    ],
    customerActions: input.actions,
    documentation: [
      {
        title: `${input.shortName} lifecycle documentation`,
        description: "Placeholder lifecycle and migration reference.",
        url: `https://access.redhat.com/placeholder/${input.shortName.toLowerCase()}-lifecycle`,
      },
    ],
    frequentlyAskedQuestions: [
      {
        question: `What is the current lifecycle status of ${input.shortName}?`,
        answer: input.statusSummary,
      },
      {
        question: `What is the recommended migration path?`,
        answer: `Migrate to ${input.successorPlatform} using ${input.migrationTool}.`,
      },
    ],
    aiContextNotes: {
      primaryIntent: `Help customers understand ${input.shortName} lifecycle risk and migration options.`,
      tone: "Clear, factual, and consultative.",
      mustEmphasize: [
        input.statusSummary,
        `Recommended destination: ${input.successorPlatform}`,
      ],
      mustAvoid: [
        "Inventing unsupported commitment dates",
        "Claiming live AI integration is available",
      ],
      escalationGuidance:
        "Escalate subscription and entitlement questions to the assigned TAM.",
      samplePrompts: [
        `What is the risk of staying on ${input.shortName}?`,
        `How should we plan migration to ${input.successorPlatform}?`,
      ],
    },
  };
}

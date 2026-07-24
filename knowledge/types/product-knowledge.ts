/**
 * Generic product knowledge contract shared across RHV, RHEL, OpenShift, etc.
 */

export interface KnowledgeDocument {
  title: string;
  description: string;
  url: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface MigrationStep {
  order: number;
  title: string;
  description: string;
}

export interface CustomerAction {
  priority: "high" | "medium" | "low";
  title: string;
  description: string;
}

export interface ProductOverview {
  name: string;
  shortName: string;
  versionsInScope: string[];
  description: string;
  primaryUseCases: string[];
  successorPlatform: string;
  migrationTool: string;
}

export interface LifecycleStatus {
  currentPhase: string;
  fullSupportEnded: string;
  extendedLifeEnds: string;
  statusSummary: string;
  urgency: "critical" | "high" | "medium" | "low";
  keyMilestones: Array<{
    date: string;
    label: string;
    description: string;
  }>;
}

export interface SupportPolicy {
  summary: string;
  included: string[];
  subscriptionRequirement: string;
  contactGuidance: string;
}

export interface SupportLimitations {
  summary: string;
  unsupported: string[];
  limited: string[];
  riskNotes: string[];
}

export interface MigrationRecommendation {
  recommendedPlatform: string;
  migrationTool: string;
  rationale: string;
  benefits: string[];
  considerations: string[];
}

export interface AiContextNotes {
  primaryIntent: string;
  tone: string;
  mustEmphasize: string[];
  mustAvoid: string[];
  escalationGuidance: string;
  samplePrompts: string[];
}

/**
 * Canonical knowledge shape consumed by the Decision Engine.
 * Product modules (RHV today; RHEL/OpenShift later) should conform to this.
 */
export interface ProductKnowledge {
  productOverview: ProductOverview;
  lifecycleStatus: LifecycleStatus;
  supportPolicy: SupportPolicy;
  supportLimitations: SupportLimitations;
  migrationRecommendation: MigrationRecommendation;
  migrationSteps: MigrationStep[];
  customerActions: CustomerAction[];
  documentation: KnowledgeDocument[];
  frequentlyAskedQuestions: FaqItem[];
  aiContextNotes: AiContextNotes;
}

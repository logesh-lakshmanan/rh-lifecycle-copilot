/**
 * Smart Documentation Assistant view models.
 *
 * Separate from ProductKnowledge.documentation so knowledge schema stays stable.
 * Swap `buildSmartDocumentationCatalog` later for Red Hat documentation APIs.
 */

export type DocumentationCategory =
  | "lifecycle"
  | "migration"
  | "support"
  | "architecture"
  | "best_practices"
  | "troubleshooting"
  | "videos";

export type DocumentationAudience =
  | "Executives"
  | "TAMs"
  | "Architects"
  | "Platform Engineers"
  | "Operators"
  | "Security / Compliance";

export type DocumentationProjectPhase =
  | "Discovery"
  | "Planning"
  | "Pilot"
  | "Execution"
  | "Stabilization"
  | "Decommission";

export type DocumentationProgressStatus =
  | "not_started"
  | "in_progress"
  | "completed";

export interface SmartDocumentationItem {
  id: string;
  title: string;
  description: string;
  url: string;
  category: DocumentationCategory;
  whyRecommended: string;
  audience: DocumentationAudience[];
  projectPhase: DocumentationProjectPhase;
  estimatedReadingMinutes: number;
  mustRead: boolean;
  /** Topic tags used for conversation relevance ranking. */
  topicTags: string[];
  /** 0–100 relevance to the active question/topic (computed at build time). */
  relevanceScore: number;
  relevanceReason: string;
  progressStatus: DocumentationProgressStatus;
}

export interface SmartDocumentationCategoryGroup {
  id: DocumentationCategory;
  label: string;
  description: string;
  items: SmartDocumentationItem[];
}

export interface SmartDocumentationProgress {
  total: number;
  completed: number;
  inProgress: number;
  mustReadTotal: number;
  mustReadCompleted: number;
  percentComplete: number;
}

export interface SmartDocumentationCatalog {
  productId: string;
  productName: string;
  activeTopic: string | null;
  categories: SmartDocumentationCategoryGroup[];
  mustRead: SmartDocumentationItem[];
  relatedResources: SmartDocumentationItem[];
  progress: SmartDocumentationProgress;
  source: "mock";
}

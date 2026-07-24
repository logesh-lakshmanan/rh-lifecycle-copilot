/**
 * Public knowledge platform API.
 *
 * Application code should use `knowledgeService` (and assessment helpers that
 * depend on it) instead of importing product files directly.
 * To add a product: create knowledge/products/<id>.ts and register it in
 * knowledge/products/index.ts.
 */

export { knowledgeService, KnowledgeService } from "./services/knowledge-service";
export type { KnowledgeProductSummary } from "./services/knowledge-service";

export type {
  ProductKnowledgeModule,
  ProductModuleStatus,
} from "./products";

export type {
  AiContextNotes,
  CustomerAction,
  FaqItem,
  KnowledgeDocument,
  LifecycleStatus,
  MigrationRecommendation,
  MigrationStep,
  ProductKnowledge,
  ProductOverview,
  SupportLimitations,
  SupportPolicy,
} from "./types/product-knowledge";

export type {
  AssessmentUrgency,
  LifecycleAssessment,
  MigrationReadiness,
  MigrationReadinessLevel,
  RecommendedAction,
  RiskLevel,
  SupportEligibility,
  SupportEligibilityStatus,
} from "./types/assessment";

export type {
  CustomerInventory,
  InventoryCsvRow,
  InventoryEnvironment,
  InventoryItem,
  InventoryProductId,
} from "./types/inventory";

export {
  assessProduct,
  assessProductKnowledge,
} from "./engine/decision-engine";
export type { AssessProductOptions } from "./engine/decision-engine";

export { assessCustomerInventory } from "./engine/portfolio-assessment";
export type {
  InventoryItemAssessment,
  PortfolioAssessmentResult,
  PortfolioHealth,
  PortfolioHealthLabel,
} from "./engine/portfolio-assessment";

export { mockCustomerInventory } from "./inventory/mock-portfolio";
export { mapCsvRowsToInventory, parseInventoryCsv } from "./inventory/csv";

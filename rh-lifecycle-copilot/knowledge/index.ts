/**
 * Product knowledge module registry.
 * Add new product knowledge files under knowledge/products and re-export here.
 */

export { rhvKnowledge } from "./products/rhv";
export type {
  AiContextNotes,
  CustomerAction,
  FaqItem,
  KnowledgeDocument,
  LifecycleStatus,
  MigrationRecommendation,
  MigrationStep,
  ProductOverview,
  RhvKnowledge,
  SupportLimitations,
  SupportPolicy,
} from "./products/rhv";

export { getProductKnowledge } from "./engine/product-knowledge";
export { availableProducts } from "./engine/products";
export type { ProductOption } from "./engine/products";

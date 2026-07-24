import {
  productModuleRegistry,
  productModules,
  type ProductKnowledgeModule,
  type ProductModuleStatus,
} from "@/knowledge/products";
import type {
  AiContextNotes,
  CustomerAction,
  FaqItem,
  KnowledgeDocument,
  LifecycleStatus,
  MigrationRecommendation,
  MigrationStep,
  ProductKnowledge,
  SupportLimitations,
  SupportPolicy,
} from "@/knowledge/types/product-knowledge";

export interface KnowledgeProductSummary {
  id: string;
  label: string;
  description: string;
  status: ProductModuleStatus;
  shortName: string;
  productName: string;
}

/**
 * KnowledgeService is the only application-facing interface for product
 * knowledge retrieval. Engines and UI should depend on this service instead of
 * importing product files directly.
 */
export class KnowledgeService {
  listProducts(options?: {
    status?: ProductModuleStatus | "all";
  }): KnowledgeProductSummary[] {
    const statusFilter = options?.status ?? "all";

    return productModules
      .filter((module) =>
        statusFilter === "all" ? true : module.status === statusFilter
      )
      .map((module) => this.toSummary(module));
  }

  getCatalog(): KnowledgeProductSummary[] {
    return this.listProducts({ status: "all" });
  }

  /**
   * Products ready for the guided Lifecycle Copilot experience.
   * Defaults to complete modules; placeholders remain available via getCatalog().
   */
  getCopilotProducts(): KnowledgeProductSummary[] {
    const complete = this.listProducts({ status: "complete" });
    return complete.length > 0 ? complete : this.getCatalog();
  }

  hasProduct(productId: string): boolean {
    return Boolean(productModuleRegistry[productId]);
  }

  getModule(productId: string): ProductKnowledgeModule | null {
    return productModuleRegistry[productId] ?? null;
  }

  getProductKnowledge(productId: string): ProductKnowledge | null {
    return this.getModule(productId)?.knowledge ?? null;
  }

  getLifecycleStatus(productId: string): LifecycleStatus | null {
    return this.getProductKnowledge(productId)?.lifecycleStatus ?? null;
  }

  getSupportPolicy(productId: string): SupportPolicy | null {
    return this.getProductKnowledge(productId)?.supportPolicy ?? null;
  }

  getSupportLimitations(productId: string): SupportLimitations | null {
    return this.getProductKnowledge(productId)?.supportLimitations ?? null;
  }

  getMigrationGuidance(productId: string): {
    recommendation: MigrationRecommendation;
    steps: MigrationStep[];
  } | null {
    const knowledge = this.getProductKnowledge(productId);
    if (!knowledge) return null;
    return {
      recommendation: knowledge.migrationRecommendation,
      steps: knowledge.migrationSteps,
    };
  }

  getFaqs(productId: string): FaqItem[] | null {
    return this.getProductKnowledge(productId)?.frequentlyAskedQuestions ?? null;
  }

  getDocumentation(productId: string): KnowledgeDocument[] | null {
    return this.getProductKnowledge(productId)?.documentation ?? null;
  }

  getCustomerActions(productId: string): CustomerAction[] | null {
    return this.getProductKnowledge(productId)?.customerActions ?? null;
  }

  getAiContextNotes(productId: string): AiContextNotes | null {
    return this.getProductKnowledge(productId)?.aiContextNotes ?? null;
  }

  private toSummary(module: ProductKnowledgeModule): KnowledgeProductSummary {
    return {
      id: module.id,
      label: module.label,
      description: module.description,
      status: module.status,
      shortName: module.knowledge.productOverview.shortName,
      productName: module.knowledge.productOverview.name,
    };
  }
}

/** Shared singleton used by Copilot, Decision Engine, and Portfolio Assessment. */
export const knowledgeService = new KnowledgeService();

import { assessProduct } from "@/knowledge/engine/decision-engine";
import { knowledgeService } from "@/knowledge/services/knowledge-service";
import type {
  LifecycleAssessment,
  RiskLevel,
} from "@/knowledge/types/assessment";
import type {
  CustomerInventory,
  InventoryItem,
} from "@/knowledge/types/inventory";

export type PortfolioHealthLabel =
  | "critical"
  | "at_risk"
  | "stable"
  | "healthy";

export interface InventoryItemAssessment {
  item: InventoryItem;
  knowledgeFound: boolean;
  assessment: LifecycleAssessment | null;
  lifecycleStatus: string;
  riskLevel: RiskLevel | "unknown";
  recommendedAction: string;
}

export interface PortfolioHealth {
  label: PortfolioHealthLabel;
  score: number;
  totalItems: number;
  assessedItems: number;
  criticalCount: number;
  highCount: number;
  mediumCount: number;
  lowCount: number;
  unknownCount: number;
  summary: string;
}

export interface PortfolioAssessmentResult {
  inventory: CustomerInventory;
  items: InventoryItemAssessment[];
  health: PortfolioHealth;
  assessedAt: string;
}

const riskWeight: Record<RiskLevel | "unknown", number> = {
  critical: 0,
  high: 35,
  medium: 65,
  low: 90,
  unknown: 50,
};

function primaryRecommendedAction(
  assessment: LifecycleAssessment | null
): string {
  if (!assessment || assessment.recommendedActions.length === 0) {
    return "No recommendation available";
  }
  return assessment.recommendedActions[0].title;
}

function deriveHealth(items: InventoryItemAssessment[]): PortfolioHealth {
  const counts = {
    critical: 0,
    high: 0,
    medium: 0,
    low: 0,
    unknown: 0,
  };

  items.forEach((item) => {
    counts[item.riskLevel] += 1;
  });

  const assessedItems = items.filter((item) => item.assessment).length;
  const weighted =
    items.reduce((sum, item) => sum + riskWeight[item.riskLevel], 0) /
    Math.max(items.length, 1);
  const score = Math.round(weighted);

  let label: PortfolioHealthLabel = "healthy";
  if (counts.critical > 0 || score < 40) label = "critical";
  else if (counts.high > 0 || score < 60) label = "at_risk";
  else if (score < 80) label = "stable";

  const summary = `Portfolio health is ${label.replace("_", " ")} with ${counts.critical} critical and ${counts.high} high-risk inventory items across ${items.length} records.`;

  return {
    label,
    score,
    totalItems: items.length,
    assessedItems,
    criticalCount: counts.critical,
    highCount: counts.high,
    mediumCount: counts.medium,
    lowCount: counts.low,
    unknownCount: counts.unknown,
    summary,
  };
}

/**
 * Assess an entire customer inventory using the existing Decision Engine.
 * Inventory adapters (mock/CSV/API) should produce CustomerInventory and call this.
 */
export function assessCustomerInventory(
  inventory: CustomerInventory,
  options?: { asOf?: Date }
): PortfolioAssessmentResult {
  const items: InventoryItemAssessment[] = inventory.items.map((item) => {
    if (!knowledgeService.hasProduct(item.productId)) {
      return {
        item,
        knowledgeFound: false,
        assessment: null,
        lifecycleStatus: "Unknown",
        riskLevel: "unknown",
        recommendedAction: "Add product knowledge module",
      };
    }

    const assessment = assessProduct(item.productId, {
      asOf: options?.asOf,
    });

    if (!assessment) {
      return {
        item,
        knowledgeFound: false,
        assessment: null,
        lifecycleStatus: "Unknown",
        riskLevel: "unknown",
        recommendedAction: "Add product knowledge module",
      };
    }

    return {
      item,
      knowledgeFound: true,
      assessment,
      lifecycleStatus: assessment.currentPhase,
      riskLevel: assessment.riskLevel,
      recommendedAction: primaryRecommendedAction(assessment),
    };
  });

  return {
    inventory,
    items,
    health: deriveHealth(items),
    assessedAt: (options?.asOf ?? new Date()).toISOString(),
  };
}

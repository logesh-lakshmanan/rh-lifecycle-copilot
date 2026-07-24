import {
  categoryBreakdown,
  kpiMetrics,
  lifecycleProducts,
  phaseDistribution,
  reportSummaries,
} from "@/data/mock";
import type { LifecycleProduct, RiskLevel } from "@/types";

/** Reference “today” for deterministic dashboard storytelling in the demo. */
export const DASHBOARD_AS_OF = "2026-07-24";

const RISK_WEIGHT: Record<RiskLevel, number> = {
  Critical: 100,
  High: 70,
  Medium: 40,
  Low: 15,
};

const PHASE_MIGRATION_PROGRESS: Record<LifecycleProduct["phase"], number> = {
  "End of Life": 15,
  "Extended Life": 35,
  "Maintenance Support": 55,
  "Full Support": 85,
};

function parseDate(value: string): Date {
  return new Date(`${value}T00:00:00`);
}

function daysBetween(from: string, to: string): number {
  const ms =
    parseDate(to).getTime() - parseDate(from).getTime();
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

export function countByRisk(products: LifecycleProduct[] = lifecycleProducts) {
  return {
    Critical: products.filter((p) => p.risk === "Critical").length,
    High: products.filter((p) => p.risk === "High").length,
    Medium: products.filter((p) => p.risk === "Medium").length,
    Low: products.filter((p) => p.risk === "Low").length,
  };
}

export function computeOverallRiskScore(
  products: LifecycleProduct[] = lifecycleProducts
): number {
  if (products.length === 0) return 0;
  const total = products.reduce(
    (sum, product) => sum + RISK_WEIGHT[product.risk],
    0
  );
  return Math.round(total / products.length);
}

export function computePortfolioHealth(
  products: LifecycleProduct[] = lifecycleProducts
): {
  score: number;
  label: "critical" | "at_risk" | "watch" | "healthy";
  summary: string;
} {
  const riskScore = computeOverallRiskScore(products);
  const healthScore = Math.max(0, Math.min(100, 100 - riskScore));
  const criticalCount = products.filter((p) => p.risk === "Critical").length;
  const highCount = products.filter((p) => p.risk === "High").length;

  let label: "critical" | "at_risk" | "watch" | "healthy";
  if (healthScore < 40 || criticalCount >= 3) label = "critical";
  else if (healthScore < 55 || criticalCount >= 1 || highCount >= 3)
    label = "at_risk";
  else if (healthScore < 75) label = "watch";
  else label = "healthy";

  const summaries: Record<typeof label, string> = {
    critical:
      "Immediate executive attention required across multiple end-of-life exposures.",
    at_risk:
      "Portfolio health is strained by high-risk products approaching support boundaries.",
    watch:
      "Portfolio is manageable, with a focused set of migrations still in flight.",
    healthy:
      "Portfolio posture is strong; continue monitoring and planned upgrade cadence.",
  };

  return { score: healthScore, label, summary: summaries[label] };
}

export function getUpcomingEolProducts(
  products: LifecycleProduct[] = lifecycleProducts,
  withinDays = 365
) {
  return products
    .map((product) => ({
      ...product,
      daysRemaining: daysBetween(DASHBOARD_AS_OF, product.supportEnds),
    }))
    .filter(
      (product) =>
        product.daysRemaining <= withinDays && product.daysRemaining >= -90
    )
    .sort((a, b) => a.daysRemaining - b.daysRemaining);
}

export function getCriticalProducts(
  products: LifecycleProduct[] = lifecycleProducts
) {
  return products
    .filter((p) => p.risk === "Critical" || p.risk === "High")
    .sort((a, b) => RISK_WEIGHT[b.risk] - RISK_WEIGHT[a.risk]);
}

export function getMigrationReadiness(
  products: LifecycleProduct[] = lifecycleProducts
) {
  const needingMigration = products.filter(
    (p) => p.risk === "Critical" || p.risk === "High" || p.phase !== "Full Support"
  );
  const avgProgress =
    needingMigration.length === 0
      ? 100
      : Math.round(
          needingMigration.reduce(
            (sum, product) => sum + PHASE_MIGRATION_PROGRESS[product.phase],
            0
          ) / needingMigration.length
        );

  const migrationsPlanned =
    reportSummaries.find((item) => item.id === "r3")?.value ?? "0";

  return {
    score: avgProgress,
    initiatives: Number(migrationsPlanned) || 0,
    inScope: needingMigration.length,
    items: needingMigration
      .slice(0, 6)
      .map((product) => ({
        id: product.id,
        label: `${product.product} ${product.version}`,
        progress: PHASE_MIGRATION_PROGRESS[product.phase],
        risk: product.risk,
        action: product.recommendedAction,
      })),
  };
}

export function getTimelineMilestones(
  products: LifecycleProduct[] = lifecycleProducts
) {
  return [...products]
    .sort(
      (a, b) =>
        parseDate(a.supportEnds).getTime() - parseDate(b.supportEnds).getTime()
    )
    .map((product) => ({
      id: product.id,
      product: product.product,
      version: product.version,
      phase: product.phase,
      risk: product.risk,
      supportEnds: product.supportEnds,
      daysRemaining: daysBetween(DASHBOARD_AS_OF, product.supportEnds),
      category: product.category,
    }));
}

export function getRiskHeatMap(
  products: LifecycleProduct[] = lifecycleProducts
) {
  const categories = Array.from(
    new Set(products.map((product) => product.category))
  ).sort();
  const risks: RiskLevel[] = ["Critical", "High", "Medium", "Low"];

  const cells = categories.flatMap((category) =>
    risks.map((risk) => ({
      category,
      risk,
      count: products.filter(
        (product) => product.category === category && product.risk === risk
      ).length,
    }))
  );

  return { categories, risks, cells };
}

export function getPriorityRecommendations(
  products: LifecycleProduct[] = lifecycleProducts
) {
  return getCriticalProducts(products)
    .slice(0, 5)
    .map((product, index) => ({
      id: product.id,
      rank: index + 1,
      title: product.recommendedAction,
      product: `${product.product} ${product.version}`,
      risk: product.risk,
      supportEnds: product.supportEnds,
      phase: product.phase,
    }));
}

export function getPortfolioDistribution() {
  return {
    phases: phaseDistribution,
    categories: categoryBreakdown,
  };
}

export function getRecentLifecycleEvents(
  products: LifecycleProduct[] = lifecycleProducts
) {
  const upcoming = getUpcomingEolProducts(products, 180).slice(0, 4);
  const critical = products.filter((p) => p.risk === "Critical").slice(0, 2);

  const events = [
    ...upcoming.map((product) => ({
      id: `eol-${product.id}`,
      type: "milestone" as const,
      title: `${product.product} ${product.version} support window`,
      detail:
        product.daysRemaining < 0
          ? `Support ended ${Math.abs(product.daysRemaining)} days ago`
          : `${product.daysRemaining} days remaining until ${product.supportEnds}`,
      timestamp: product.supportEnds,
      severity: product.risk,
    })),
    ...critical.map((product) => ({
      id: `risk-${product.id}`,
      type: "risk" as const,
      title: `Critical exposure: ${product.product}`,
      detail: product.recommendedAction,
      timestamp: DASHBOARD_AS_OF,
      severity: product.risk,
    })),
  ];

  return events
    .sort((a, b) => a.timestamp.localeCompare(b.timestamp))
    .slice(0, 7);
}

export function getExecutiveSummary(
  products: LifecycleProduct[] = lifecycleProducts
) {
  const health = computePortfolioHealth(products);
  const riskScore = computeOverallRiskScore(products);
  const critical = products.filter((p) => p.risk === "Critical").length;
  const upcoming = getUpcomingEolProducts(products, 365);
  const migration = getMigrationReadiness(products);
  const byRisk = countByRisk(products);

  return {
    asOf: DASHBOARD_AS_OF,
    productCount: products.length,
    health,
    riskScore,
    criticalProducts: critical,
    upcomingEolCount: upcoming.length,
    nextEol: upcoming[0] ?? null,
    migration,
    byRisk,
  };
}

/**
 * Leadership-facing narrative composed from existing KPI + inventory signals.
 * Presentation only — does not alter assessment or knowledge logic.
 */
export function getExecutiveBriefing(
  products: LifecycleProduct[] = lifecycleProducts
) {
  const managedCount =
    kpiMetrics.find((metric) => metric.id === "products")?.value ??
    String(products.length);
  const immediateAttention =
    kpiMetrics.find((metric) => metric.id === "risks")?.value ??
    String(products.filter((product) => product.risk === "Critical").length);

  const priorityProduct =
    products.find(
      (product) =>
        product.product.includes("Virtualization") &&
        product.version.includes("4.4")
    ) ?? getCriticalProducts(products)[0];

  const priorityLabel = priorityProduct
    ? `${priorityProduct.product.includes("Virtualization") ? "RHV" : priorityProduct.product} ${priorityProduct.version}`
    : "RHV 4.4 SP1";

  const narrative = [
    `Your organization has ${managedCount} Red Hat products under management. ${immediateAttention} products require immediate attention due to lifecycle risk.`,
    `${priorityLabel} is approaching the end of Extended Life, making migration planning the highest priority.`,
    `Completing RHV migration and RHEL 7 upgrades over the next two quarters will significantly reduce operational and support risk.`,
  ].join(" ");

  return {
    asOf: DASHBOARD_AS_OF,
    title: "Executive briefing",
    subtitle: "30-second portfolio narrative for leadership reviews",
    narrative,
    highlights: [
      {
        id: "managed",
        label: "Products under management",
        value: managedCount,
      },
      {
        id: "attention",
        label: "Require immediate attention",
        value: immediateAttention,
      },
      {
        id: "priority",
        label: "Highest priority",
        value: priorityLabel,
      },
      {
        id: "horizon",
        label: "Action horizon",
        value: "Next 2 quarters",
      },
    ],
    priorities: [
      "Complete RHV migration planning and execution",
      "Advance RHEL 7 upgrades across production estates",
    ],
  };
}


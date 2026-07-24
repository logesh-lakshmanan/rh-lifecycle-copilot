import type { ProductKnowledge } from "@/knowledge";
import type {
  MigrationPlan,
  MigrationPlannerTask,
  MigrationTaskPriority,
  MigrationTaskStatus,
} from "@/types/migration-planner";

interface TaskEnrichment {
  owner: string;
  estimatedDurationDays: number;
  status: MigrationTaskStatus;
  purpose: string;
  expectedOutcome: string;
  stakeholders: string[];
  commonRisks: string[];
  documentationTitles?: string[];
}

/**
 * Mock enrichment keyed by customer-action title.
 * Keeps ProductKnowledge unchanged while enabling planner UX.
 * Replace with API payloads later without changing the planner UI contract.
 */
const ACTION_ENRICHMENT: Record<string, TaskEnrichment> = {
  "Confirm Extended Life entitlement and TAM engagement": {
    owner: "TAM / Account Team",
    estimatedDurationDays: 5,
    status: "completed",
    purpose:
      "Confirm Premium entitlement coverage and establish executive sponsorship for Extended Life and migration.",
    expectedOutcome:
      "Named TAM engagement, confirmed entitlements, and a scheduled migration planning workshop.",
    stakeholders: ["TAM", "Subscription Ops", "Platform Owner"],
    commonRisks: [
      "Unclear entitlement scope delays support escalation",
      "Missing executive sponsor slows funding decisions",
    ],
    documentationTitles: [
      "RHV Product Lifecycle Policy",
      "Extended Life Support Terms",
    ],
  },
  "Complete a migration readiness assessment": {
    owner: "Virtualization Architecture",
    estimatedDurationDays: 15,
    status: "in_progress",
    purpose:
      "Inventory RHV estate complexity and identify blockers before committing to migration waves.",
    expectedOutcome:
      "Scored readiness report with blockers, pilot candidates, and dependency map.",
    stakeholders: [
      "Virtualization Ops",
      "Network Engineering",
      "Storage Engineering",
    ],
    commonRisks: [
      "Incomplete inventory underestimates wave effort",
      "Storage/network gaps discovered late in pilot",
    ],
    documentationTitles: [
      "RHV to OpenShift Virtualization Migration Path",
      "OpenShift Virtualization Documentation",
    ],
  },
  "Select pilot workloads": {
    owner: "Platform Engineering",
    estimatedDurationDays: 7,
    status: "not_started",
    purpose:
      "Choose low-risk VMs that validate MTV cutover without jeopardizing critical services.",
    expectedOutcome:
      "Approved pilot set of 5–10 VMs with acceptance criteria and rollback owners.",
    stakeholders: ["App Owners", "Platform Engineering", "SRE"],
    commonRisks: [
      "Pilot set too critical for early learning",
      "Missing application acceptance tests",
    ],
    documentationTitles: ["Migration Toolkit for Virtualization Guide"],
  },
  "Build a business case and timeline": {
    owner: "Program Management",
    estimatedDurationDays: 10,
    status: "not_started",
    purpose:
      "Secure funding and leadership alignment against the Extended Life end date.",
    expectedOutcome:
      "Approved budget, milestone plan, and executive reporting cadence through target completion.",
    stakeholders: ["CIO / VP Infrastructure", "Finance", "TAM"],
    commonRisks: [
      "Underfunded cluster sizing",
      "Timeline slips past Extended Life end date",
    ],
    documentationTitles: [
      "RHV Product Lifecycle Policy",
      "RHV to OpenShift Virtualization Migration Path",
    ],
  },
  "Document rollback and business continuity plans": {
    owner: "SRE / Continuity",
    estimatedDurationDays: 8,
    status: "not_started",
    purpose:
      "Ensure each migration wave has recoverable failure modes and clear communication paths.",
    expectedOutcome:
      "Wave runbooks with rollback procedures, RTO/RPO assumptions, and owner contacts.",
    stakeholders: ["SRE", "App Owners", "Service Desk"],
    commonRisks: [
      "Rollback untested before production waves",
      "Unclear communication during cutover windows",
    ],
    documentationTitles: ["Migration Toolkit for Virtualization Guide"],
  },
  "Upskill operations teams": {
    owner: "Enablement Lead",
    estimatedDurationDays: 20,
    status: "not_started",
    purpose:
      "Prepare day-2 operations for OpenShift Virtualization and MTV workflows.",
    expectedOutcome:
      "Trained virtualization and platform teams with handover checklists for steady-state ops.",
    stakeholders: ["Virtualization Ops", "Platform Engineering", "Learning"],
    commonRisks: [
      "Skills gap after RHV decommission",
      "Insufficient coverage for on-call rotations",
    ],
    documentationTitles: [
      "OpenShift Virtualization Documentation",
      "Migration Toolkit for Virtualization Guide",
    ],
  },
};

const DEFAULT_ENRICHMENT: TaskEnrichment = {
  owner: "Migration Program",
  estimatedDurationDays: 10,
  status: "not_started",
  purpose:
    "Advance product migration readiness using the documented customer action.",
  expectedOutcome:
    "Action completed with clear owners, evidence, and readiness to proceed.",
  stakeholders: ["Product Owner", "TAM", "Platform Engineering"],
  commonRisks: [
    "Unclear ownership delays execution",
    "Dependencies on adjacent teams are discovered late",
  ],
};

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 48);
}

function resolveDocs(
  knowledge: ProductKnowledge,
  titles?: string[]
): MigrationPlannerTask["recommendedDocumentation"] {
  if (!titles || titles.length === 0) {
    return knowledge.documentation.slice(0, 2).map((doc) => ({
      title: doc.title,
      url: doc.url,
    }));
  }

  return titles
    .map((title) =>
      knowledge.documentation.find((doc) => doc.title === title)
    )
    .filter((doc): doc is NonNullable<typeof doc> => Boolean(doc))
    .map((doc) => ({ title: doc.title, url: doc.url }));
}

/**
 * Builds a Migration Plan from ProductKnowledge.
 * Future: replace body with API fetch while keeping MigrationPlan return shape.
 */
export function buildMigrationPlan(
  productId: string,
  knowledge: ProductKnowledge
): MigrationPlan {
  let offset = 0;

  const tasks: MigrationPlannerTask[] = knowledge.customerActions.map(
    (action, index) => {
      const enrichment = ACTION_ENRICHMENT[action.title] ?? {
        ...DEFAULT_ENRICHMENT,
        estimatedDurationDays: 7 + index * 2,
        status: (index === 0
          ? "in_progress"
          : "not_started") as MigrationTaskStatus,
      };

      const task: MigrationPlannerTask = {
        id: `${productId}-${slugify(action.title)}`,
        title: action.title,
        description: action.description,
        priority: action.priority as MigrationTaskPriority,
        owner: enrichment.owner,
        estimatedDurationDays: enrichment.estimatedDurationDays,
        status: enrichment.status,
        purpose: enrichment.purpose,
        expectedOutcome: enrichment.expectedOutcome,
        stakeholders: enrichment.stakeholders,
        recommendedDocumentation: resolveDocs(
          knowledge,
          enrichment.documentationTitles
        ),
        commonRisks: enrichment.commonRisks,
        timelineOffsetDays: offset,
      };

      offset += enrichment.estimatedDurationDays;
      return task;
    }
  );

  const estimatedTotalDays = Math.max(
    offset,
    tasks.reduce((sum, task) => sum + task.estimatedDurationDays, 0)
  );

  const timelinePhases = tasks.map((task) => ({
    id: `phase-${task.id}`,
    label: task.title,
    startDay: task.timelineOffsetDays,
    endDay: task.timelineOffsetDays + task.estimatedDurationDays,
    status: task.status,
  }));

  return {
    productId,
    productName: knowledge.productOverview.name,
    shortName: knowledge.productOverview.shortName,
    targetPlatform: knowledge.migrationRecommendation.recommendedPlatform,
    migrationTool: knowledge.migrationRecommendation.migrationTool,
    targetCompletionDate: knowledge.lifecycleStatus.extendedLifeEnds,
    estimatedTotalDays,
    tasks,
    timelinePhases,
    source: "mock",
  };
}

export function computePlanProgress(tasks: MigrationPlannerTask[]): {
  percent: number;
  completed: number;
  total: number;
  remainingDays: number;
} {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.status === "completed").length;
  const percent =
    total === 0 ? 0 : Math.round((completed / total) * 100);
  const remainingDays = tasks
    .filter((task) => task.status !== "completed")
    .reduce((sum, task) => sum + task.estimatedDurationDays, 0);

  return { percent, completed, total, remainingDays };
}

export function getNextRecommendedTask(
  tasks: MigrationPlannerTask[]
): MigrationPlannerTask | null {
  const priorityRank: Record<MigrationTaskPriority, number> = {
    high: 0,
    medium: 1,
    low: 2,
  };

  const active = tasks
    .filter((task) => task.status === "in_progress")
    .sort(
      (a, b) => priorityRank[a.priority] - priorityRank[b.priority]
    );
  if (active[0]) return active[0];

  const pending = tasks
    .filter(
      (task) =>
        task.status === "not_started" || task.status === "blocked"
    )
    .sort(
      (a, b) => priorityRank[a.priority] - priorityRank[b.priority]
    );

  return pending[0] ?? null;
}

/** Cycle helper for interactive mock status updates (local state only). */
export function cycleTaskStatus(
  status: MigrationTaskStatus
): MigrationTaskStatus {
  const order: MigrationTaskStatus[] = [
    "not_started",
    "in_progress",
    "completed",
    "blocked",
  ];
  const index = order.indexOf(status);
  return order[(index + 1) % order.length];
}

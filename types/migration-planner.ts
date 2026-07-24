/**
 * Migration Planner view models.
 *
 * These are presentation/orchestration contracts separate from ProductKnowledge.
 * Swap `buildMigrationPlan` / repository later for API or persistent storage.
 */

export type MigrationTaskStatus =
  | "not_started"
  | "in_progress"
  | "completed"
  | "blocked";

export type MigrationTaskPriority = "high" | "medium" | "low";

export interface MigrationPlannerDocument {
  title: string;
  url: string;
}

export interface MigrationPlannerTask {
  id: string;
  title: string;
  description: string;
  priority: MigrationTaskPriority;
  owner: string;
  estimatedDurationDays: number;
  status: MigrationTaskStatus;
  purpose: string;
  expectedOutcome: string;
  stakeholders: string[];
  recommendedDocumentation: MigrationPlannerDocument[];
  commonRisks: string[];
  /** Days from plan start when this task is scheduled to begin. */
  timelineOffsetDays: number;
}

export interface MigrationPlanTimelinePhase {
  id: string;
  label: string;
  startDay: number;
  endDay: number;
  status: MigrationTaskStatus;
}

export interface MigrationPlan {
  productId: string;
  productName: string;
  shortName: string;
  targetPlatform: string;
  migrationTool: string;
  targetCompletionDate: string;
  estimatedTotalDays: number;
  tasks: MigrationPlannerTask[];
  timelinePhases: MigrationPlanTimelinePhase[];
  /**
   * Optional persistence/source marker for future API wiring.
   * `mock` today; later `api` | `local`.
   */
  source: "mock";
}

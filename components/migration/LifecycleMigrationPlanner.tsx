"use client";

import {
  ArrowUpRight,
  CalendarRange,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleDashed,
  Clock3,
  Flag,
  PauseCircle,
  PlayCircle,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import type { ProductKnowledge } from "@/knowledge";
import {
  buildMigrationPlan,
  computePlanProgress,
  cycleTaskStatus,
  getNextRecommendedTask,
} from "@/lib/migration-planner";
import type {
  MigrationPlannerTask,
  MigrationTaskStatus,
} from "@/types/migration-planner";
import { cn } from "@/lib/utils";

interface LifecycleMigrationPlannerProps {
  productId: string;
  knowledge: ProductKnowledge;
}

const priorityVariant: Record<
  MigrationPlannerTask["priority"],
  "danger" | "warning" | "secondary"
> = {
  high: "danger",
  medium: "warning",
  low: "secondary",
};

const statusMeta: Record<
  MigrationTaskStatus,
  {
    label: string;
    variant: "success" | "warning" | "secondary" | "outline" | "danger";
    icon: typeof CheckCircle2;
  }
> = {
  completed: {
    label: "Completed",
    variant: "success",
    icon: CheckCircle2,
  },
  in_progress: {
    label: "In progress",
    variant: "warning",
    icon: PlayCircle,
  },
  not_started: {
    label: "Not started",
    variant: "secondary",
    icon: CircleDashed,
  },
  blocked: {
    label: "Blocked",
    variant: "danger",
    icon: PauseCircle,
  },
};

function TaskDetails({ task }: { task: MigrationPlannerTask }) {
  return (
    <div className="space-y-4 border-t bg-muted/15 px-4 py-4 text-sm">
      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
            Purpose
          </p>
          <p className="mt-1 leading-relaxed text-muted-foreground">
            {task.purpose}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
            Expected outcome
          </p>
          <p className="mt-1 leading-relaxed text-muted-foreground">
            {task.expectedOutcome}
          </p>
        </div>
      </div>

      <div>
        <p className="mb-2 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          <Users className="h-3.5 w-3.5" aria-hidden />
          Stakeholders
        </p>
        <div className="flex flex-wrap gap-2">
          {task.stakeholders.map((stakeholder) => (
            <Badge key={stakeholder} variant="outline" className="font-normal">
              {stakeholder}
            </Badge>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Recommended documentation
        </p>
        <ul className="space-y-2">
          {task.recommendedDocumentation.map((doc) => (
            <li key={doc.url}>
              <a
                href={doc.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-foreground underline-offset-2 hover:underline"
              >
                {doc.title}
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Common risks
        </p>
        <ul className="space-y-2">
          {task.commonRisks.map((risk) => (
            <li
              key={risk}
              className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-3 py-2 text-muted-foreground"
            >
              {risk}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function MigrationTaskRow({
  task,
  expanded,
  isNext,
  onToggleExpand,
  onCycleStatus,
}: {
  task: MigrationPlannerTask;
  expanded: boolean;
  isNext: boolean;
  onToggleExpand: () => void;
  onCycleStatus: () => void;
}) {
  const StatusIcon = statusMeta[task.status].icon;

  return (
    <article
      className={cn(
        "overflow-hidden rounded-xl border bg-card transition-shadow",
        isNext && "border-primary/40 shadow-sm ring-1 ring-primary/15"
      )}
    >
      <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between">
        <button
          type="button"
          className="min-w-0 flex-1 text-left"
          onClick={onToggleExpand}
          aria-expanded={expanded}
        >
          <div className="flex flex-wrap items-center gap-2">
            {expanded ? (
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            ) : (
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            )}
            <p className="text-sm font-semibold tracking-tight">{task.title}</p>
            {isNext ? (
              <Badge variant="default" className="font-normal">
                <Flag className="mr-1 h-3 w-3" aria-hidden />
                Next recommended
              </Badge>
            ) : null}
          </div>
          <p className="mt-1 pl-6 text-xs leading-relaxed text-muted-foreground">
            {task.description}
          </p>
        </button>

        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
          <Badge variant={priorityVariant[task.priority]}>
            {task.priority} priority
          </Badge>
          <Badge variant={statusMeta[task.status].variant}>
            <StatusIcon className="mr-1 h-3 w-3" aria-hidden />
            {statusMeta[task.status].label}
          </Badge>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={onCycleStatus}
            aria-label={`Change status for ${task.title}`}
          >
            Update status
          </Button>
        </div>
      </div>

      <div className="grid gap-2 border-t bg-muted/10 px-4 py-3 text-xs text-muted-foreground sm:grid-cols-3">
        <p>
          <span className="font-medium text-foreground">Owner:</span> {task.owner}
        </p>
        <p className="inline-flex items-center gap-1">
          <Clock3 className="h-3.5 w-3.5" aria-hidden />
          <span className="font-medium text-foreground">Duration:</span>{" "}
          {task.estimatedDurationDays} days
        </p>
        <p>
          <span className="font-medium text-foreground">Window:</span> Day{" "}
          {task.timelineOffsetDays + 1}–
          {task.timelineOffsetDays + task.estimatedDurationDays}
        </p>
      </div>

      {expanded ? <TaskDetails task={task} /> : null}
    </article>
  );
}

export function LifecycleMigrationPlanner({
  productId,
  knowledge,
}: LifecycleMigrationPlannerProps) {
  const seedPlan = useMemo(
    () => buildMigrationPlan(productId, knowledge),
    [productId, knowledge]
  );

  const [tasks, setTasks] = useState(seedPlan.tasks);
  const [expandedId, setExpandedId] = useState<string | null>(
    () =>
      getNextRecommendedTask(seedPlan.tasks)?.id ??
      seedPlan.tasks[0]?.id ??
      null
  );

  const progress = computePlanProgress(tasks);
  const nextTask = getNextRecommendedTask(tasks);
  const totalDays = Math.max(
    seedPlan.estimatedTotalDays,
    ...tasks.map(
      (task) => task.timelineOffsetDays + task.estimatedDurationDays
    ),
    1
  );

  function handleCycleStatus(taskId: string) {
    setTasks((current) =>
      current.map((task) =>
        task.id === taskId
          ? { ...task, status: cycleTaskStatus(task.status) }
          : task
      )
    );
  }

  if (tasks.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Lifecycle Migration Planner</CardTitle>
          <CardDescription>
            No customer actions are available for this product yet.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card className="copilot-enter overflow-hidden">
      <CardHeader className="border-b bg-muted/20">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-2">
            <CardTitle className="flex items-center gap-2">
              <CalendarRange className="h-4 w-4 text-primary" aria-hidden />
              Lifecycle Migration Planner
            </CardTitle>
            <CardDescription>
              Interactive action plan for {seedPlan.productName} →{" "}
              {seedPlan.targetPlatform} via {seedPlan.migrationTool}
            </CardDescription>
          </div>
          <Badge variant="outline" className="w-fit font-normal">
            Source: {seedPlan.source} · API-ready
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-6 pt-5">
        <div className="rounded-xl border bg-muted/20 p-4">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Overall progress
              </p>
              <p className="mt-1 text-2xl font-semibold tabular-nums tracking-tight">
                {progress.percent}%
              </p>
              <p className="text-xs text-muted-foreground">
                {progress.completed} of {progress.total} tasks complete ·{" "}
                {progress.remainingDays} days remaining (est.)
              </p>
            </div>
            <div className="text-right text-xs text-muted-foreground">
              <p>
                Target completion{" "}
                <span className="font-medium text-foreground">
                  {seedPlan.targetCompletionDate}
                </span>
              </p>
              <p className="mt-1">
                Planned horizon{" "}
                <span className="font-medium text-foreground">
                  {seedPlan.estimatedTotalDays} days
                </span>
              </p>
            </div>
          </div>
          <Progress value={progress.percent} className="h-2.5" />
        </div>

        {nextTask ? (
          <div className="rounded-xl border border-primary/25 bg-accent/40 p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Next recommended action
                </p>
                <p className="mt-1 text-sm font-semibold tracking-tight">
                  {nextTask.title}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Owner: {nextTask.owner} · {nextTask.estimatedDurationDays} days ·{" "}
                  {nextTask.priority} priority
                </p>
              </div>
              <Button
                type="button"
                size="sm"
                onClick={() => setExpandedId(nextTask.id)}
              >
                Review details
              </Button>
            </div>
          </div>
        ) : null}

        <div>
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="text-sm font-semibold tracking-tight">
              Estimated migration timeline
            </p>
            <p className="text-[11px] text-muted-foreground">
              Relative day scale from plan start
            </p>
          </div>
          <div className="space-y-2 rounded-xl border bg-card p-3">
            {tasks.map((task) => {
              const left = (task.timelineOffsetDays / totalDays) * 100;
              const width = Math.max(
                (task.estimatedDurationDays / totalDays) * 100,
                4
              );
              return (
                <div key={task.id} className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="truncate font-medium">{task.title}</span>
                    <span className="shrink-0 tabular-nums text-muted-foreground">
                      D{task.timelineOffsetDays + 1}–D
                      {task.timelineOffsetDays + task.estimatedDurationDays}
                    </span>
                  </div>
                  <div className="relative h-2.5 overflow-hidden rounded-full bg-muted">
                    <div
                      className={cn(
                        "absolute top-0 h-full rounded-full transition-all duration-300",
                        task.status === "completed" && "bg-emerald-600",
                        task.status === "in_progress" && "bg-amber-500",
                        task.status === "not_started" && "bg-slate-400",
                        task.status === "blocked" && "bg-red-600"
                      )}
                      style={{ left: `${left}%`, width: `${width}%` }}
                      title={`${task.title}: ${task.estimatedDurationDays} days`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <Separator />

        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold tracking-tight">
              Migration checklist
            </p>
            <p className="text-[11px] text-muted-foreground">
              Expand a task for purpose, outcomes, stakeholders, docs, and risks
            </p>
          </div>

          {tasks.map((task) => (
            <MigrationTaskRow
              key={task.id}
              task={task}
              expanded={expandedId === task.id}
              isNext={nextTask?.id === task.id}
              onToggleExpand={() =>
                setExpandedId((current) =>
                  current === task.id ? null : task.id
                )
              }
              onCycleStatus={() => handleCycleStatus(task.id)}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

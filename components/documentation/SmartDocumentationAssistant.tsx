"use client";

import {
  ArrowUpRight,
  BookOpen,
  Clock3,
  Filter,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";

import type { LifecycleIntent } from "@/assistant";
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
  buildSmartDocumentationCatalog,
  cycleDocumentationProgress,
} from "@/lib/smart-documentation";
import type {
  DocumentationCategory,
  SmartDocumentationItem,
} from "@/types/smart-documentation";
import { cn } from "@/lib/utils";

export interface ConversationDocTopic {
  question: string;
  intent: LifecycleIntent;
}

interface SmartDocumentationAssistantProps {
  productId: string;
  knowledge: ProductKnowledge;
  conversationTopic?: ConversationDocTopic | null;
}

const progressVariant: Record<
  SmartDocumentationItem["progressStatus"],
  "secondary" | "warning" | "success"
> = {
  not_started: "secondary",
  in_progress: "warning",
  completed: "success",
};

const progressLabel: Record<SmartDocumentationItem["progressStatus"], string> =
  {
    not_started: "Not started",
    in_progress: "In progress",
    completed: "Completed",
  };

function DocumentCard({
  item,
  onCycleProgress,
}: {
  item: SmartDocumentationItem;
  onCycleProgress: (id: string) => void;
}) {
  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-xl border bg-card p-4 transition-shadow hover:shadow-sm",
        item.mustRead && "border-primary/30 ring-1 ring-primary/10"
      )}
    >
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {item.mustRead ? (
            <Badge variant="default" className="font-normal">
              <Star className="mr-1 h-3 w-3" aria-hidden />
              Must Read
            </Badge>
          ) : null}
          <Badge variant="outline" className="font-normal capitalize">
            {item.category.replace(/_/g, " ")}
          </Badge>
        </div>
        <Badge variant={progressVariant[item.progressStatus]} className="font-normal">
          {progressLabel[item.progressStatus]}
        </Badge>
      </div>

      <a
        href={item.url}
        target="_blank"
        rel="noreferrer"
        className="group inline-flex items-start gap-1.5 text-sm font-semibold tracking-tight text-foreground hover:underline"
      >
        <span>{item.title}</span>
        <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>
      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
        {item.description}
      </p>

      <div className="mt-3 space-y-2 text-xs text-muted-foreground">
        <p>
          <span className="font-medium text-foreground">Why recommended:</span>{" "}
          {item.whyRecommended}
        </p>
        <p className="inline-flex items-start gap-1.5">
          <Users className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
          <span>
            <span className="font-medium text-foreground">Audience:</span>{" "}
            {item.audience.join(", ")}
          </span>
        </p>
        <p>
          <span className="font-medium text-foreground">Project phase:</span>{" "}
          {item.projectPhase}
        </p>
        <p className="inline-flex items-center gap-1.5">
          <Clock3 className="h-3.5 w-3.5" aria-hidden />
          <span>
            <span className="font-medium text-foreground">Reading time:</span>{" "}
            {item.estimatedReadingMinutes} min
          </span>
        </p>
      </div>

      <div className="mt-4 rounded-lg border bg-muted/25 p-2.5">
        <div className="mb-1 flex items-center justify-between gap-2 text-[11px]">
          <span className="font-medium text-foreground">
            Relevance to current question
          </span>
          <span className="tabular-nums text-muted-foreground">
            {item.relevanceScore}%
          </span>
        </div>
        <Progress value={item.relevanceScore} className="h-1.5" />
        <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">
          {item.relevanceReason}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <a
          href={item.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-8 items-center justify-center rounded-md border border-input bg-background px-3 text-xs font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          Open resource
        </a>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => onCycleProgress(item.id)}
        >
          Update progress
        </Button>
      </div>
    </article>
  );
}

export function SmartDocumentationAssistant({
  productId,
  knowledge,
  conversationTopic = null,
}: SmartDocumentationAssistantProps) {
  const seed = useMemo(
    () =>
      buildSmartDocumentationCatalog({
        productId,
        knowledge,
        activeTopic: conversationTopic?.question ?? null,
        activeIntent: conversationTopic?.intent ?? null,
      }),
    [productId, knowledge, conversationTopic]
  );

  const [progressById, setProgressById] = useState<
    Record<string, SmartDocumentationItem["progressStatus"]>
  >(() =>
    Object.fromEntries(
      seed.categories
        .flatMap((group) => group.items)
        .map((item) => [item.id, item.progressStatus])
    )
  );
  const [activeCategory, setActiveCategory] = useState<
    DocumentationCategory | "all"
  >("all");

  const items = useMemo(() => {
    const flat = seed.categories.flatMap((group) =>
      group.items.map((item) => ({
        ...item,
        progressStatus: progressById[item.id] ?? item.progressStatus,
      }))
    );
    return flat;
  }, [seed, progressById]);

  const progress = useMemo(() => {
    const total = items.length;
    const completed = items.filter((item) => item.progressStatus === "completed")
      .length;
    const inProgress = items.filter(
      (item) => item.progressStatus === "in_progress"
    ).length;
    const mustRead = items.filter((item) => item.mustRead);
    const mustReadCompleted = mustRead.filter(
      (item) => item.progressStatus === "completed"
    ).length;
    return {
      total,
      completed,
      inProgress,
      mustReadTotal: mustRead.length,
      mustReadCompleted,
      percentComplete: total === 0 ? 0 : Math.round((completed / total) * 100),
    };
  }, [items]);

  const mustRead = items
    .filter((item) => item.mustRead)
    .sort((a, b) => b.relevanceScore - a.relevanceScore);

  const relatedResources = [...items]
    .sort((a, b) => b.relevanceScore - a.relevanceScore)
    .slice(0, 4);

  const visibleGroups = seed.categories
    .map((group) => ({
      ...group,
      items: items
        .filter((item) => item.category === group.id)
        .filter((item) =>
          activeCategory === "all" ? true : item.category === activeCategory
        ),
    }))
    .filter((group) => group.items.length > 0);

  function handleCycleProgress(id: string) {
    setProgressById((current) => ({
      ...current,
      [id]: cycleDocumentationProgress(current[id] ?? "not_started"),
    }));
  }

  return (
    <Card className="copilot-enter overflow-hidden">
      <CardHeader className="border-b bg-muted/20">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-2">
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-primary" aria-hidden />
              Smart Documentation Assistant
            </CardTitle>
            <CardDescription>
              Categorized recommendations for {seed.productName}
              {conversationTopic
                ? ` · ranked for “${conversationTopic.question}”`
                : " · ranked for the selected product context"}
            </CardDescription>
          </div>
          <Badge variant="outline" className="w-fit font-normal">
            Source: {seed.source} · docs-API ready
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-6 pt-5">
        <div className="rounded-xl border bg-muted/20 p-4">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Documentation progress
              </p>
              <p className="mt-1 text-2xl font-semibold tabular-nums tracking-tight">
                {progress.percentComplete}%
              </p>
              <p className="text-xs text-muted-foreground">
                {progress.completed} completed · {progress.inProgress} in
                progress · {progress.mustReadCompleted}/
                {progress.mustReadTotal} must-read done
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              {progress.total} resources in catalog
            </p>
          </div>
          <Progress value={progress.percentComplete} className="h-2.5" />
        </div>

        {mustRead.length > 0 ? (
          <div>
            <div className="mb-3 flex items-center gap-2">
              <Star className="h-4 w-4 text-primary" aria-hidden />
              <p className="text-sm font-semibold tracking-tight">Must Read</p>
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              {mustRead.slice(0, 4).map((item) => (
                <DocumentCard
                  key={item.id}
                  item={item}
                  onCycleProgress={handleCycleProgress}
                />
              ))}
            </div>
          </div>
        ) : null}

        <div>
          <div className="mb-3 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-muted-foreground" aria-hidden />
            <p className="text-sm font-semibold tracking-tight">
              Related resources
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {relatedResources.map((item) => (
              <a
                key={`related-${item.id}`}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border bg-card p-3 transition-colors hover:bg-muted/30"
              >
                <div className="mb-2 flex flex-wrap gap-1.5">
                  <Badge variant="secondary" className="text-[10px] font-normal">
                    {item.relevanceScore}% match
                  </Badge>
                  {item.mustRead ? (
                    <Badge variant="outline" className="text-[10px] font-normal">
                      Must Read
                    </Badge>
                  ) : null}
                </div>
                <p className="text-sm font-medium tracking-tight">{item.title}</p>
                <p className="mt-1 line-clamp-2 text-[11px] text-muted-foreground">
                  {item.relevanceReason}
                </p>
              </a>
            ))}
          </div>
        </div>

        <Separator />

        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" aria-hidden />
              <p className="text-sm font-semibold tracking-tight">
                Browse by category
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                size="sm"
                variant={activeCategory === "all" ? "default" : "outline"}
                onClick={() => setActiveCategory("all")}
              >
                All
              </Button>
              {seed.categories.map((group) => (
                <Button
                  key={group.id}
                  type="button"
                  size="sm"
                  variant={activeCategory === group.id ? "default" : "outline"}
                  onClick={() => setActiveCategory(group.id)}
                  disabled={group.items.length === 0}
                >
                  {group.label}
                </Button>
              ))}
            </div>
          </div>

          {visibleGroups.map((group) => (
            <div key={group.id} className="space-y-3">
              <div>
                <p className="text-sm font-semibold tracking-tight">
                  {group.label}
                </p>
                <p className="text-xs text-muted-foreground">
                  {group.description}
                </p>
              </div>
              <div className="grid gap-4 lg:grid-cols-2">
                {group.items.map((item) => (
                  <DocumentCard
                    key={item.id}
                    item={item}
                    onCycleProgress={handleCycleProgress}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

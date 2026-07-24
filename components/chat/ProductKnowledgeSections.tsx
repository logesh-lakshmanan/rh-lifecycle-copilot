import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { RhvKnowledge } from "@/knowledge";

interface ProductKnowledgeSectionsProps {
  knowledge: RhvKnowledge;
}

const urgencyVariant: Record<
  RhvKnowledge["lifecycleStatus"]["urgency"],
  "danger" | "warning" | "secondary" | "success"
> = {
  critical: "danger",
  high: "warning",
  medium: "secondary",
  low: "success",
};

const priorityVariant: Record<
  RhvKnowledge["customerActions"][number]["priority"],
  "danger" | "warning" | "secondary"
> = {
  high: "danger",
  medium: "warning",
  low: "secondary",
};

export function ProductKnowledgeSections({
  knowledge,
}: ProductKnowledgeSectionsProps) {
  const {
    productOverview,
    lifecycleStatus,
    supportPolicy,
    supportLimitations,
    migrationRecommendation,
    customerActions,
    documentation,
    frequentlyAskedQuestions,
  } = knowledge;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <CardTitle className="text-base">Lifecycle Status</CardTitle>
              <CardDescription>{productOverview.name}</CardDescription>
            </div>
            <Badge variant={urgencyVariant[lifecycleStatus.urgency]}>
              {lifecycleStatus.currentPhase}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            {lifecycleStatus.statusSummary}
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border p-3">
              <p className="text-xs text-muted-foreground">Full support ended</p>
              <p className="text-sm font-medium">
                {lifecycleStatus.fullSupportEnded}
              </p>
            </div>
            <div className="rounded-lg border p-3">
              <p className="text-xs text-muted-foreground">Extended life ends</p>
              <p className="text-sm font-medium">
                {lifecycleStatus.extendedLifeEnds}
              </p>
            </div>
          </div>
          <div className="space-y-2">
            {lifecycleStatus.keyMilestones.map((milestone) => (
              <div
                key={`${milestone.date}-${milestone.label}`}
                className="rounded-lg border p-3"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-medium">{milestone.label}</p>
                  <Badge variant="outline">{milestone.date}</Badge>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {milestone.description}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Support Policy</CardTitle>
            <CardDescription>
              What remains available during Extended Life
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">{supportPolicy.summary}</p>
            <ul className="space-y-2 text-sm">
              {supportPolicy.included.map((item) => (
                <li key={item} className="rounded-lg border p-3">
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted-foreground">
              {supportPolicy.subscriptionRequirement}
            </p>
            <p className="text-xs text-muted-foreground">
              {supportPolicy.contactGuidance}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Support Limitations</CardTitle>
            <CardDescription>
              Boundaries and residual risk during Extended Life
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              {supportLimitations.summary}
            </p>
            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Unsupported
              </p>
              <ul className="space-y-2 text-sm">
                {supportLimitations.unsupported.map((item) => (
                  <li key={item} className="rounded-lg border border-red-500/20 bg-red-500/5 p-3">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Limited
              </p>
              <ul className="space-y-2 text-sm">
                {supportLimitations.limited.map((item) => (
                  <li key={item} className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Migration Recommendation</CardTitle>
          <CardDescription>
            Recommended destination platform and migration tooling
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border p-3">
              <p className="text-xs text-muted-foreground">Recommended platform</p>
              <p className="text-sm font-semibold">
                {migrationRecommendation.recommendedPlatform}
              </p>
            </div>
            <div className="rounded-lg border p-3">
              <p className="text-xs text-muted-foreground">Migration tool</p>
              <p className="text-sm font-semibold">
                {migrationRecommendation.migrationTool}
              </p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            {migrationRecommendation.rationale}
          </p>
          <div className="grid gap-4 lg:grid-cols-2">
            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Benefits
              </p>
              <ul className="space-y-2 text-sm">
                {migrationRecommendation.benefits.map((item) => (
                  <li key={item} className="rounded-lg border p-3">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Considerations
              </p>
              <ul className="space-y-2 text-sm">
                {migrationRecommendation.considerations.map((item) => (
                  <li key={item} className="rounded-lg border p-3">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Customer Actions</CardTitle>
          <CardDescription>
            Prioritized next steps for Extended Life customers
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {customerActions.map((action) => (
            <div key={action.title} className="rounded-lg border p-4">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-medium">{action.title}</p>
                <Badge variant={priorityVariant[action.priority]}>
                  {action.priority}
                </Badge>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {action.description}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Documentation</CardTitle>
          <CardDescription>
            Reference materials for lifecycle and migration planning
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2">
          {documentation.map((doc) => (
            <a
              key={doc.title}
              href={doc.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border p-4 transition-colors hover:bg-muted/40"
            >
              <p className="text-sm font-medium">{doc.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {doc.description}
              </p>
              <p className="mt-2 truncate text-xs text-primary">{doc.url}</p>
            </a>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Frequently Asked Questions</CardTitle>
          <CardDescription>
            Common questions about RHV End-of-Life and migration
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {frequentlyAskedQuestions.map((faq) => (
            <div key={faq.question} className="rounded-lg border p-4">
              <p className="text-sm font-medium">{faq.question}</p>
              <p className="mt-1 text-sm text-muted-foreground">{faq.answer}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

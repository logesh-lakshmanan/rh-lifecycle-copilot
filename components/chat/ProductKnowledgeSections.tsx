import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LifecycleMigrationPlanner } from "@/components/migration/LifecycleMigrationPlanner";
import {
  SmartDocumentationAssistant,
  type ConversationDocTopic,
} from "@/components/documentation/SmartDocumentationAssistant";
import type { ProductKnowledge } from "@/knowledge";

interface ProductKnowledgeSectionsProps {
  productId: string;
  knowledge: ProductKnowledge;
  conversationTopic?: ConversationDocTopic | null;
}

const urgencyVariant: Record<
  ProductKnowledge["lifecycleStatus"]["urgency"],
  "danger" | "warning" | "secondary" | "success"
> = {
  critical: "danger",
  high: "warning",
  medium: "secondary",
  low: "success",
};

export function ProductKnowledgeSections({
  productId,
  knowledge,
  conversationTopic = null,
}: ProductKnowledgeSectionsProps) {
  const {
    productOverview,
    lifecycleStatus,
    supportPolicy,
    supportLimitations,
    migrationRecommendation,
    frequentlyAskedQuestions,
  } = knowledge;

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden">
        <CardHeader className="border-b bg-muted/20">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <CardTitle>Lifecycle Status</CardTitle>
              <CardDescription>{productOverview.name}</CardDescription>
            </div>
            <Badge variant={urgencyVariant[lifecycleStatus.urgency]}>
              {lifecycleStatus.currentPhase}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 pt-5">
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
        <Card className="overflow-hidden">
          <CardHeader className="border-b bg-muted/20">
            <CardTitle>Support Policy</CardTitle>
            <CardDescription>
              What remains available during Extended Life
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 pt-5">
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

        <Card className="overflow-hidden">
          <CardHeader className="border-b bg-muted/20">
            <CardTitle>Support Limitations</CardTitle>
            <CardDescription>
              Boundaries and residual risk during Extended Life
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-5">
            <p className="text-sm text-muted-foreground">
              {supportLimitations.summary}
            </p>
            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Unsupported
              </p>
              <ul className="space-y-2 text-sm">
                {supportLimitations.unsupported.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-red-500/20 bg-red-500/5 p-3"
                  >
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
                  <li
                    key={item}
                    className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <CardHeader className="border-b bg-muted/20">
          <CardTitle>Migration Recommendation</CardTitle>
          <CardDescription>
            Recommended destination platform and migration tooling
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 pt-5">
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

      <LifecycleMigrationPlanner
        key={productId}
        productId={productId}
        knowledge={knowledge}
      />

      <SmartDocumentationAssistant
        key={`${productId}-${conversationTopic?.question ?? "default"}`}
        productId={productId}
        knowledge={knowledge}
        conversationTopic={conversationTopic}
      />

      <Card className="overflow-hidden">
        <CardHeader className="border-b bg-muted/20">
          <CardTitle>Frequently Asked Questions</CardTitle>
          <CardDescription>
            Common questions about product lifecycle and migration
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 pt-5">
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

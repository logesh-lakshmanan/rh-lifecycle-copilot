"use client";

import {
  Building2,
  CalendarClock,
  Handshake,
  Headphones,
  Route,
  Sparkles,
  UsersRound,
  UserRoundCog,
  type LucideIcon,
} from "lucide-react";
import { useMemo } from "react";

import type { LifecycleIntent } from "@/assistant";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { LifecycleAssessment, ProductKnowledge } from "@/knowledge";
import { buildEscalationAdvisorInsight } from "@/lib/escalation-advisor";
import type { EscalationTeamId } from "@/types/escalation-advisor";
import { cn } from "@/lib/utils";

interface EscalationContactAdvisorProps {
  productId: string;
  knowledge: ProductKnowledge;
  assessment: LifecycleAssessment;
  conversationTopic?: {
    question: string;
    intent: LifecycleIntent;
  } | null;
}

const teamIcon: Record<EscalationTeamId, LucideIcon> = {
  support: Headphones,
  tam: UserRoundCog,
  account: Building2,
  consulting: UsersRound,
  partner: Handshake,
};

export function EscalationContactAdvisor({
  productId,
  knowledge,
  assessment,
  conversationTopic = null,
}: EscalationContactAdvisorProps) {
  const insight = useMemo(
    () =>
      buildEscalationAdvisorInsight({
        productId,
        knowledge,
        assessment,
        activeTopic: conversationTopic?.question ?? null,
        activeIntent: conversationTopic?.intent ?? null,
      }),
    [productId, knowledge, assessment, conversationTopic]
  );

  const primaryContact =
    insight.contacts.find(
      (contact) => contact.id === insight.primaryRecommendation.teamId
    ) ?? insight.contacts[0];

  return (
    <section aria-labelledby="escalation-advisor-heading">
      <Card className="copilot-enter overflow-hidden">
        <CardHeader className="border-b bg-muted/20">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="space-y-2">
              <CardTitle
                id="escalation-advisor-heading"
                className="flex items-center gap-2"
              >
                <Route className="h-4 w-4 text-primary" aria-hidden />
                Intelligent Escalation & Contact Advisor
              </CardTitle>
              <CardDescription>
                Context-aware Red Hat engagement guidance for{" "}
                {insight.productName}
                {insight.activeTopic
                  ? ` · tuned to “${insight.activeTopic}”`
                  : " · based on lifecycle stage and recommended action"}
              </CardDescription>
            </div>
            <Badge variant="outline" className="w-fit font-normal">
              Source: {insight.source} · CRM/portal ready
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-8 pt-5">
          <div className="rounded-xl border border-primary/20 bg-accent/30 p-5">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" aria-hidden />
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Recommended team
              </p>
              <Badge variant="default" className="font-normal">
                {insight.primaryRecommendation.confidence}% confidence
              </Badge>
            </div>
            <h3 className="text-base font-semibold tracking-tight">
              Engage {primaryContact.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {insight.primaryRecommendation.rationale}
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {insight.primaryRecommendation.basedOn.map((item) => (
                <li key={item}>
                  <Badge variant="secondary" className="font-normal">
                    {item}
                  </Badge>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted-foreground">
              Decision context: {insight.recommendedActionLabel}
            </p>
            {insight.secondaryRecommendations.length > 0 ? (
              <p className="mt-2 text-xs text-muted-foreground">
                Also consider:{" "}
                {insight.secondaryRecommendations
                  .map((rec) => {
                    const contact = insight.contacts.find(
                      (card) => card.id === rec.teamId
                    );
                    return contact?.shortName ?? rec.teamId;
                  })
                  .join(" · ")}
              </p>
            ) : null}
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              {insight.supportContactGuidance}
            </p>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold tracking-tight">
              Lifecycle escalation journey
            </p>
            <ol className="grid gap-3 md:grid-cols-5">
              {insight.journey.map((step) => (
                <li
                  key={step.id}
                  className={cn(
                    "rounded-xl border p-3",
                    step.isCurrent
                      ? "border-primary/40 bg-primary/5 ring-1 ring-primary/15"
                      : "bg-card"
                  )}
                >
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold">{step.label}</p>
                    {step.isCurrent ? (
                      <Badge variant="default" className="text-[10px] font-normal">
                        Current
                      </Badge>
                    ) : null}
                  </div>
                  <p className="text-[11px] leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {step.teamIds.map((teamId) => {
                      const contact = insight.contacts.find(
                        (card) => card.id === teamId
                      );
                      return (
                        <Badge
                          key={`${step.id}-${teamId}`}
                          variant="outline"
                          className="text-[10px] font-normal"
                        >
                          {contact?.shortName ?? teamId}
                        </Badge>
                      );
                    })}
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold tracking-tight">
              Red Hat contact cards
            </p>
            <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
              {insight.contacts.map((contact) => {
                const Icon = teamIcon[contact.id];
                const isPrimary =
                  contact.id === insight.primaryRecommendation.teamId;
                return (
                  <article
                    key={contact.id}
                    className={cn(
                      "flex h-full flex-col rounded-xl border bg-card p-4",
                      isPrimary && "border-primary/35 ring-1 ring-primary/15"
                    )}
                  >
                    <div className="mb-3 flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border bg-muted/40">
                          <Icon className="h-4 w-4" aria-hidden />
                        </span>
                        <div>
                          <p className="text-sm font-semibold tracking-tight">
                            {contact.name}
                          </p>
                          <p className="text-[11px] text-muted-foreground">
                            {contact.mockContact.channel}
                          </p>
                        </div>
                      </div>
                      {isPrimary ? (
                        <Badge variant="default" className="font-normal">
                          Recommended
                        </Badge>
                      ) : null}
                    </div>

                    <p className="text-xs leading-relaxed text-muted-foreground">
                      <span className="font-medium text-foreground">Purpose:</span>{" "}
                      {contact.purpose}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      <span className="font-medium text-foreground">
                        When to engage:
                      </span>{" "}
                      {contact.whenToEngage}
                    </p>

                    <div className="mt-3">
                      <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                        Expected outcomes
                      </p>
                      <ul className="space-y-1.5 text-xs text-muted-foreground">
                        {contact.expectedOutcomes.map((item) => (
                          <li key={item} className="rounded-md border bg-muted/20 px-2.5 py-1.5">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-3">
                      <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                        Typical customer scenarios
                      </p>
                      <ul className="space-y-1.5 text-xs text-muted-foreground">
                        {contact.typicalScenarios.map((item) => (
                          <li key={item}>• {item}</li>
                        ))}
                      </ul>
                    </div>

                    <p className="mt-auto pt-3 text-[11px] text-muted-foreground">
                      Mock contact:{" "}
                      <span className="font-medium text-foreground">
                        {contact.mockContact.value}
                      </span>
                    </p>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border bg-muted/20 p-5">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <CalendarClock className="h-4 w-4 text-primary" aria-hidden />
              <p className="text-sm font-semibold tracking-tight">
                Suggested next conversation
              </p>
              <Badge variant="secondary" className="font-normal">
                {insight.suggestedConversation.urgencyLabel}
              </Badge>
            </div>
            <h3 className="text-base font-semibold tracking-tight">
              {insight.suggestedConversation.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {insight.suggestedConversation.objective}
            </p>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <div className="rounded-lg border bg-card p-3">
                <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
                  Duration
                </p>
                <p className="mt-1 text-sm font-semibold">
                  {insight.suggestedConversation.durationMinutes} minutes
                </p>
              </div>
              <div className="rounded-lg border bg-card p-3 md:col-span-2">
                <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
                  Suggested attendees
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {insight.suggestedConversation.suggestedAttendees.map(
                    (attendee) => (
                      <Badge
                        key={attendee}
                        variant="outline"
                        className="font-normal"
                      >
                        {attendee}
                      </Badge>
                    )
                  )}
                </div>
              </div>
            </div>
            <div className="mt-4">
              <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                Prep notes
              </p>
              <ul className="space-y-2 text-xs text-muted-foreground">
                {insight.suggestedConversation.prepNotes.map((note) => (
                  <li
                    key={note}
                    className="rounded-lg border bg-card px-3 py-2"
                  >
                    {note}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

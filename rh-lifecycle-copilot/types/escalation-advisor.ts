/**
 * Intelligent Escalation & Contact Advisor view models.
 *
 * Separate from ProductKnowledge so contact/CRM data can later come from
 * Customer Portal or Salesforce without changing knowledge schemas.
 */

export type EscalationTeamId =
  | "support"
  | "tam"
  | "account"
  | "consulting"
  | "partner";

export type EscalationJourneyStage =
  | "awareness"
  | "planning"
  | "execution"
  | "stabilization"
  | "decommission";

export interface EscalationContactCard {
  id: EscalationTeamId;
  name: string;
  shortName: string;
  purpose: string;
  whenToEngage: string;
  expectedOutcomes: string[];
  typicalScenarios: string[];
  /** Mock contact channel for demo; replace with CRM/portal links later. */
  mockContact: {
    channel: string;
    value: string;
  };
  journeyStages: EscalationJourneyStage[];
}

export interface EscalationRecommendation {
  teamId: EscalationTeamId;
  confidence: number;
  rationale: string;
  basedOn: string[];
}

export interface EscalationJourneyStep {
  id: EscalationJourneyStage;
  label: string;
  description: string;
  teamIds: EscalationTeamId[];
  isCurrent: boolean;
}

export interface SuggestedConversation {
  title: string;
  objective: string;
  suggestedAttendees: string[];
  durationMinutes: number;
  prepNotes: string[];
  urgencyLabel: string;
}

export interface EscalationAdvisorInsight {
  productId: string;
  productName: string;
  lifecyclePhase: string;
  recommendedActionLabel: string;
  activeTopic: string | null;
  primaryRecommendation: EscalationRecommendation;
  secondaryRecommendations: EscalationRecommendation[];
  contacts: EscalationContactCard[];
  journey: EscalationJourneyStep[];
  suggestedConversation: SuggestedConversation;
  supportContactGuidance: string;
  source: "mock";
}

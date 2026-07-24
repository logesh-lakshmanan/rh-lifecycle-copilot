import type { LifecycleIntent } from "@/assistant/types";
import type { LifecycleAssessment, ProductKnowledge } from "@/knowledge";
import { buildDecisionAdvisorInsight } from "@/lib/decision-advisor";
import type {
  EscalationAdvisorInsight,
  EscalationContactCard,
  EscalationJourneyStage,
  EscalationJourneyStep,
  EscalationRecommendation,
  EscalationTeamId,
  SuggestedConversation,
} from "@/types/escalation-advisor";

const CONTACT_CARDS: EscalationContactCard[] = [
  {
    id: "support",
    name: "Red Hat Support",
    shortName: "Support",
    purpose:
      "Resolve product defects, entitlement questions, and severity-driven technical incidents.",
    whenToEngage:
      "When you need case-based assistance, Extended Life clarification, or break/fix guidance on supported products.",
    expectedOutcomes: [
      "Tracked support case with severity and SLA",
      "Workaround or resolution guidance",
      "Escalation path for critical production impact",
    ],
    typicalScenarios: [
      "Unexpected RHV behavior during Extended Life",
      "Entitlement validation for Premium coverage",
      "Security advisory interpretation for in-support platforms",
    ],
    mockContact: {
      channel: "Customer Portal",
      value: "support.example.redhat.com/cases",
    },
    journeyStages: ["awareness", "execution", "stabilization"],
  },
  {
    id: "tam",
    name: "Technical Account Managers",
    shortName: "TAM",
    purpose:
      "Provide proactive lifecycle guidance, risk reviews, and migration planning continuity.",
    whenToEngage:
      "When Extended Life risk is rising and you need a trusted technical advisor across support and architecture decisions.",
    expectedOutcomes: [
      "Named TAM engagement and cadence",
      "Migration readiness checklist and risk register",
      "Coordinated path across Support and Account teams",
    ],
    typicalScenarios: [
      "RHV Extended Life migration planning workshops",
      "Quarterly lifecycle risk reviews with leadership",
      "Pilot readiness validation before MTV waves",
    ],
    mockContact: {
      channel: "Assigned TAM",
      value: "tam.desk@example.redhat.com",
    },
    journeyStages: ["awareness", "planning", "execution", "stabilization"],
  },
  {
    id: "account",
    name: "Account Teams",
    shortName: "Account",
    purpose:
      "Align commercial coverage, subscriptions, and executive sponsorship for lifecycle programs.",
    whenToEngage:
      "When funding, subscription scope, or executive buy-in is required to proceed with migration.",
    expectedOutcomes: [
      "Subscription and entitlement alignment",
      "Executive sponsor identification",
      "Commercial path for services or capacity expansion",
    ],
    typicalScenarios: [
      "Business case for OpenShift Virtualization capacity",
      "Premium subscription confirmation for Extended Life",
      "Executive briefing on EOL exposure",
    ],
    mockContact: {
      channel: "Account Manager",
      value: "account.team@example.redhat.com",
    },
    journeyStages: ["awareness", "planning", "decommission"],
  },
  {
    id: "consulting",
    name: "Red Hat Consulting",
    shortName: "Consulting",
    purpose:
      "Deliver architecture, migration factories, and hands-on execution for complex estates.",
    whenToEngage:
      "When migration complexity, skills gaps, or timeline pressure exceed internal capacity.",
    expectedOutcomes: [
      "Migration factory plan and wave design",
      "Architecture validation for destination platform",
      "Accelerated pilot-to-production delivery",
    ],
    typicalScenarios: [
      "Large RHV estate with multi-site constraints",
      "Compressed timeline before Extended Life ends",
      "Need for MTV runbooks and enablement at scale",
    ],
    mockContact: {
      channel: "Consulting engagement desk",
      value: "consulting@example.redhat.com",
    },
    journeyStages: ["planning", "execution", "stabilization"],
  },
  {
    id: "partner",
    name: "Certified Partners",
    shortName: "Partners",
    purpose:
      "Extend delivery capacity with Red Hat–certified partners for regional or specialized workstreams.",
    whenToEngage:
      "When local delivery, specialized integration, or surge staffing is required alongside Red Hat teams.",
    expectedOutcomes: [
      "Partner delivery plan aligned to Red Hat architecture",
      "Regional implementation coverage",
      "Coordinated escalation back to Red Hat when needed",
    ],
    typicalScenarios: [
      "Regional data-center migration waves",
      "Application owner workshops across business units",
      "Supplemental MTV cutover staffing",
    ],
    mockContact: {
      channel: "Partner finder",
      value: "partners.example.redhat.com/find",
    },
    journeyStages: ["planning", "execution", "decommission"],
  },
];

function journeyStageFromPhase(phase: string): EscalationJourneyStage {
  const normalized = phase.toLowerCase();
  if (normalized.includes("end of life") || normalized.includes("eol")) {
    return "decommission";
  }
  if (normalized.includes("extended")) {
    return "planning";
  }
  if (normalized.includes("maintenance")) {
    return "awareness";
  }
  if (normalized.includes("full support")) {
    return "awareness";
  }
  return "planning";
}

function rankTeams(options: {
  intent: LifecycleIntent | null;
  journeyStage: EscalationJourneyStage;
  recommendedAction: string;
  question: string | null;
}): EscalationRecommendation[] {
  const scores: Record<EscalationTeamId, number> = {
    support: 20,
    tam: 30,
    account: 18,
    consulting: 16,
    partner: 12,
  };
  const reasons: Record<EscalationTeamId, string[]> = {
    support: [],
    tam: [],
    account: [],
    consulting: [],
    partner: [],
  };

  const { intent, journeyStage, recommendedAction, question } = options;
  const q = (question ?? "").toLowerCase();

  if (intent === "support_eligibility" || q.includes("support") || q.includes("eligible")) {
    scores.support += 35;
    scores.tam += 18;
    reasons.support.push("Question focuses on support eligibility");
    reasons.tam.push("TAM can confirm Extended Life coverage path");
  }

  if (intent === "migration_guidance" || q.includes("migrat") || recommendedAction === "migrate") {
    scores.tam += 28;
    scores.consulting += 32;
    scores.partner += 14;
    reasons.tam.push("Migration planning benefits from TAM facilitation");
    reasons.consulting.push("Recommended action is migrate / high complexity delivery");
  }

  if (intent === "risks" || q.includes("risk") || q.includes("security")) {
    scores.tam += 24;
    scores.account += 16;
    reasons.tam.push("Risk posture reviews are a core TAM engagement");
    reasons.account.push("Leadership risk briefings often need account sponsorship");
  }

  if (intent === "lifecycle_status" || q.includes("lifecycle") || q.includes("eol")) {
    scores.tam += 22;
    scores.account += 18;
    reasons.tam.push("Lifecycle stage guidance is typically TAM-led");
  }

  if (intent === "portfolio_recommendations" || q.includes("portfolio")) {
    scores.account += 26;
    scores.tam += 16;
    reasons.account.push("Portfolio prioritization usually needs account-level alignment");
  }

  if (journeyStage === "planning") {
    scores.tam += 12;
    scores.consulting += 10;
  }
  if (journeyStage === "execution") {
    scores.consulting += 18;
    scores.partner += 12;
    scores.support += 8;
  }
  if (journeyStage === "decommission") {
    scores.account += 10;
    scores.partner += 10;
  }

  if (q.includes("consult") || q.includes("services")) {
    scores.consulting += 30;
    reasons.consulting.push("User asked about consulting / services engagement");
  }
  if (q.includes("partner")) {
    scores.partner += 30;
    reasons.partner.push("User asked about partner delivery options");
  }
  if (q.includes("account") || q.includes("funding") || q.includes("business case")) {
    scores.account += 28;
    reasons.account.push("Commercial / funding conversation indicated");
  }

  const ranked = (Object.keys(scores) as EscalationTeamId[])
    .map((teamId) => ({
      teamId,
      confidence: Math.max(5, Math.min(98, scores[teamId])),
      rationale:
        reasons[teamId][0] ??
        "Relevant based on current lifecycle stage and recommended action.",
      basedOn: [
        ...(intent ? [`Intent: ${intent.replace(/_/g, " ")}`] : []),
        `Lifecycle journey: ${journeyStage}`,
        `Recommended action: ${recommendedAction}`,
        ...reasons[teamId].slice(0, 2),
      ],
    }))
    .sort((a, b) => b.confidence - a.confidence);

  return ranked;
}

function buildJourney(
  current: EscalationJourneyStage
): EscalationJourneyStep[] {
  const steps: Array<Omit<EscalationJourneyStep, "isCurrent">> = [
    {
      id: "awareness",
      label: "Awareness",
      description: "Confirm exposure, entitlements, and executive attention.",
      teamIds: ["support", "tam", "account"],
    },
    {
      id: "planning",
      label: "Planning",
      description: "Shape migration plan, funding, and architecture choices.",
      teamIds: ["tam", "account", "consulting", "partner"],
    },
    {
      id: "execution",
      label: "Execution",
      description: "Run pilots and production waves with delivery partners.",
      teamIds: ["consulting", "partner", "support", "tam"],
    },
    {
      id: "stabilization",
      label: "Stabilization",
      description: "Harden operations and close residual support risk.",
      teamIds: ["tam", "support", "consulting"],
    },
    {
      id: "decommission",
      label: "Decommission",
      description: "Retire legacy platforms and close commercial obligations.",
      teamIds: ["account", "partner", "tam"],
    },
  ];

  return steps.map((step) => ({
    ...step,
    isCurrent: step.id === current,
  }));
}

function buildSuggestedConversation(options: {
  productName: string;
  shortName: string;
  primaryTeam: EscalationContactCard;
  recommendedAction: string;
  journeyStage: EscalationJourneyStage;
  urgency: LifecycleAssessment["urgency"];
}): SuggestedConversation {
  const { productName, shortName, primaryTeam, recommendedAction, journeyStage, urgency } =
    options;

  if (primaryTeam.id === "consulting" || recommendedAction === "migrate") {
    return {
      title: `${shortName} migration planning workshop`,
      objective: `Align on target architecture, pilot scope, and delivery model for migrating ${productName}.`,
      suggestedAttendees: [
        primaryTeam.shortName,
        "Platform Engineering",
        "Virtualization Ops",
        "TAM",
      ],
      durationMinutes: 60,
      prepNotes: [
        "Bring current inventory counts and top 10 application dependencies",
        "Confirm Premium / Extended Life entitlement status",
        "Identify preferred pilot workloads and maintenance windows",
      ],
      urgencyLabel:
        urgency === "immediate" || urgency === "near_term"
          ? "Schedule within 2 weeks"
          : "Schedule this month",
    };
  }

  if (primaryTeam.id === "account") {
    return {
      title: "Executive lifecycle risk & funding sync",
      objective:
        "Secure sponsorship and commercial alignment for lifecycle remediation.",
      suggestedAttendees: ["Account Team", "TAM", "Infrastructure leadership"],
      durationMinutes: 45,
      prepNotes: [
        "Prepare EOL timeline and business-impact summary",
        "Outline stay-vs-migrate cost implications",
      ],
      urgencyLabel: "Schedule before next quarterly review",
    };
  }

  if (primaryTeam.id === "support") {
    return {
      title: "Support eligibility & case strategy call",
      objective: `Clarify support boundaries and escalation path for ${shortName}.`,
      suggestedAttendees: ["Red Hat Support", "TAM", "Operations lead"],
      durationMinutes: 30,
      prepNotes: [
        "Collect recent incidents and entitlement IDs",
        "List open questions on Extended Life coverage",
      ],
      urgencyLabel: "Schedule this week if production risk is active",
    };
  }

  return {
    title: `${primaryTeam.shortName} engagement kickoff`,
    objective: `Establish next actions for the ${journeyStage} stage of the ${shortName} lifecycle journey.`,
    suggestedAttendees: [primaryTeam.name, "Customer platform owner", "TAM"],
    durationMinutes: 45,
    prepNotes: [
      "Share current Decision Advisor recommendation",
      "List blockers and desired outcomes for the next 30 days",
    ],
    urgencyLabel: "Schedule within 2–3 weeks",
  };
}

export interface BuildEscalationAdvisorOptions {
  productId: string;
  knowledge: ProductKnowledge;
  assessment: LifecycleAssessment;
  activeTopic?: string | null;
  activeIntent?: LifecycleIntent | null;
}

/**
 * Builds escalation guidance from knowledge + assessment + conversation context.
 * Future: enrich contacts via Customer Portal / CRM while keeping this return shape.
 */
export function buildEscalationAdvisorInsight(
  options: BuildEscalationAdvisorOptions
): EscalationAdvisorInsight {
  const {
    productId,
    knowledge,
    assessment,
    activeTopic = null,
    activeIntent = null,
  } = options;

  const decision = buildDecisionAdvisorInsight(
    productId,
    knowledge,
    assessment
  );
  const journeyStage = journeyStageFromPhase(assessment.currentPhase);
  const ranked = rankTeams({
    intent: activeIntent,
    journeyStage,
    recommendedAction: decision.decision.recommendedAction,
    question: activeTopic,
  });

  const primary = ranked[0];
  const secondary = ranked.slice(1, 3);
  const primaryContact =
    CONTACT_CARDS.find((card) => card.id === primary.teamId) ?? CONTACT_CARDS[1];

  return {
    productId,
    productName: knowledge.productOverview.name,
    lifecyclePhase: assessment.currentPhase,
    recommendedActionLabel: decision.decision.headline,
    activeTopic,
    primaryRecommendation: primary,
    secondaryRecommendations: secondary,
    contacts: CONTACT_CARDS,
    journey: buildJourney(journeyStage),
    suggestedConversation: buildSuggestedConversation({
      productName: knowledge.productOverview.name,
      shortName: knowledge.productOverview.shortName,
      primaryTeam: primaryContact,
      recommendedAction: decision.decision.recommendedAction,
      journeyStage,
      urgency: assessment.urgency,
    }),
    supportContactGuidance: knowledge.supportPolicy.contactGuidance,
    source: "mock",
  };
}

export function getEscalationContactById(
  teamId: EscalationTeamId
): EscalationContactCard | undefined {
  return CONTACT_CARDS.find((card) => card.id === teamId);
}

/**
 * RHV End-of-Life knowledge source for the AI Assistant.
 * Static structured content only — no UI or runtime integrations.
 */

export interface KnowledgeDocument {
  title: string;
  description: string;
  url: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface MigrationStep {
  order: number;
  title: string;
  description: string;
}

export interface CustomerAction {
  priority: "high" | "medium" | "low";
  title: string;
  description: string;
}

export interface ProductOverview {
  name: string;
  shortName: string;
  versionsInScope: string[];
  description: string;
  primaryUseCases: string[];
  successorPlatform: string;
  migrationTool: string;
}

export interface LifecycleStatus {
  currentPhase: string;
  fullSupportEnded: string;
  extendedLifeEnds: string;
  statusSummary: string;
  urgency: "critical" | "high" | "medium" | "low";
  keyMilestones: Array<{
    date: string;
    label: string;
    description: string;
  }>;
}

export interface SupportPolicy {
  summary: string;
  included: string[];
  subscriptionRequirement: string;
  contactGuidance: string;
}

export interface SupportLimitations {
  summary: string;
  unsupported: string[];
  limited: string[];
  riskNotes: string[];
}

export interface MigrationRecommendation {
  recommendedPlatform: string;
  migrationTool: string;
  rationale: string;
  benefits: string[];
  considerations: string[];
}

export interface AiContextNotes {
  primaryIntent: string;
  tone: string;
  mustEmphasize: string[];
  mustAvoid: string[];
  escalationGuidance: string;
  samplePrompts: string[];
}

export interface RhvKnowledge {
  productOverview: ProductOverview;
  lifecycleStatus: LifecycleStatus;
  supportPolicy: SupportPolicy;
  supportLimitations: SupportLimitations;
  migrationRecommendation: MigrationRecommendation;
  migrationSteps: MigrationStep[];
  customerActions: CustomerAction[];
  documentation: KnowledgeDocument[];
  frequentlyAskedQuestions: FaqItem[];
  aiContextNotes: AiContextNotes;
}

export const rhvKnowledge: RhvKnowledge = {
  productOverview: {
    name: "Red Hat Virtualization",
    shortName: "RHV",
    versionsInScope: ["RHV 4.3", "RHV 4.4", "RHV 4.4 SP1"],
    description:
      "Red Hat Virtualization is an enterprise KVM-based virtualization platform used to host and manage virtual machines across clustered hypervisor environments. RHV has entered End-of-Life planning, and customers are expected to migrate workloads to a supported Red Hat platform.",
    primaryUseCases: [
      "Enterprise virtual machine hosting on KVM hypervisors",
      "Centralized cluster, storage, and network management",
      "Traditional three-tier application virtualization",
      "Data center consolidation and private cloud foundations",
    ],
    successorPlatform: "OpenShift Virtualization",
    migrationTool: "Migration Toolkit for Virtualization (MTV)",
  },

  lifecycleStatus: {
    currentPhase: "Extended Life Phase",
    fullSupportEnded: "2023-06-30",
    extendedLifeEnds: "2026-06-30",
    statusSummary:
      "RHV is past Full Support and is currently in Extended Life. Security and limited support continue under Extended Life terms until June 30, 2026, after which RHV will no longer receive product support.",
    urgency: "critical",
    keyMilestones: [
      {
        date: "2020-11-01",
        label: "RHV 4.4 General Availability",
        description:
          "RHV 4.4 released as the primary enterprise virtualization stream.",
      },
      {
        date: "2023-06-30",
        label: "Full Support Ends",
        description:
          "Standard maintenance, feature updates, and non-security defect resolution discontinued.",
      },
      {
        date: "2024-01-01",
        label: "Extended Life Phase",
        description:
          "Limited support continues with restricted security errata and case handling.",
      },
      {
        date: "2026-06-30",
        label: "Extended Life Support Ends",
        description:
          "All RHV product support ceases. Environments should be migrated or decommissioned.",
      },
    ],
  },

  supportPolicy: {
    summary:
      "During Extended Life, eligible Premium subscription customers may continue to open support cases and receive selected Critical and Important security errata. Extended Life is not equivalent to Full Support.",
    included: [
      "Premium 24×7 support case acceptance for Severity 1–4 under Extended Life terms",
      "Technical Account Manager engagement for migration planning",
      "Selected Critical and Important security advisories",
      "Access to existing RHV knowledge base articles and published documentation",
    ],
    subscriptionRequirement:
      "Active Red Hat Premium subscription covering RHV is required for Extended Life entitlements.",
    contactGuidance:
      "Work with your assigned Technical Account Manager (TAM) or Red Hat Support for case handling, risk review, and migration planning.",
  },

  supportLimitations: {
    summary:
      "Extended Life significantly narrows what Red Hat will deliver for RHV. Customers should treat remaining time as a migration window, not a long-term operating model.",
    unsupported: [
      "New feature development or product enhancements",
      "Non-security bug fixes outside narrowly defined exceptions",
      "New RHV deployments or greenfield installations",
      "In-place RHV version upgrades as a long-term strategy",
      "Hardware certification expansions for new platforms",
    ],
    limited: [
      "Security errata limited to Critical and Important impact ratings",
      "Advisory architecture guidance focused on migration readiness",
      "Operational troubleshooting for existing supported configurations only",
    ],
    riskNotes: [
      "Remaining on RHV past Extended Life end date leaves workloads without vendor support.",
      "Compliance and audit exposure increases as security maintenance narrows.",
      "Skills, spare capacity, and partner ecosystem for RHV will continue to shrink.",
    ],
  },

  migrationRecommendation: {
    recommendedPlatform: "OpenShift Virtualization",
    migrationTool: "Migration Toolkit for Virtualization (MTV)",
    rationale:
      "OpenShift Virtualization is the strategic Red Hat destination for RHV workloads. It enables VM and container workloads on a common Kubernetes-based platform, while MTV provides a supported path to discover, plan, and migrate virtual machines.",
    benefits: [
      "Continued Red Hat enterprise support and roadmap alignment",
      "Unified operations for virtual machines and containers",
      "Supported migration tooling with MTV for inventory and cutover workflows",
      "Improved long-term modernization options beyond lift-and-shift",
    ],
    considerations: [
      "Validate storage, networking, and guest OS compatibility before cutover",
      "Plan capacity for peak migration windows and rollback procedures",
      "Align application owners on maintenance windows and acceptance testing",
      "Budget for OpenShift cluster sizing and operational readiness training",
    ],
  },

  migrationSteps: [
    {
      order: 1,
      title: "Inventory and assess the RHV estate",
      description:
        "Capture clusters, hypervisors, VMs, storage domains, networks, and dependencies. Identify high-risk and low-risk migration candidates.",
    },
    {
      order: 2,
      title: "Define the target OpenShift Virtualization architecture",
      description:
        "Size clusters, confirm networking and storage design, and establish environments for pilot and production migrations.",
    },
    {
      order: 3,
      title: "Install and configure MTV",
      description:
        "Deploy Migration Toolkit for Virtualization, connect source RHV providers, and validate provider credentials and network reachability.",
    },
    {
      order: 4,
      title: "Run a pilot migration",
      description:
        "Migrate a small set of non-critical VMs, validate guest functionality, measure cutover time, and refine runbooks.",
    },
    {
      order: 5,
      title: "Execute wave-based production migration",
      description:
        "Migrate remaining workloads in prioritized waves with maintenance windows, rollback plans, and stakeholder communication.",
    },
    {
      order: 6,
      title: "Decommission RHV and close Extended Life risk",
      description:
        "Retire RHV infrastructure after validation, update CMDB and support contacts, and confirm no production dependency remains.",
    },
  ],

  customerActions: [
    {
      priority: "high",
      title: "Confirm Extended Life entitlement and TAM engagement",
      description:
        "Verify Premium subscription coverage and schedule a migration planning session with your Technical Account Manager.",
    },
    {
      priority: "high",
      title: "Complete a migration readiness assessment",
      description:
        "Inventory workloads and identify blockers for OpenShift Virtualization and MTV before committing to wave plans.",
    },
    {
      priority: "high",
      title: "Select pilot workloads",
      description:
        "Choose 5–10 low-risk VMs to validate MTV cutover, networking, storage, and application acceptance tests.",
    },
    {
      priority: "medium",
      title: "Build a business case and timeline",
      description:
        "Align migration funding, target completion before June 30, 2026, and define executive reporting milestones.",
    },
    {
      priority: "medium",
      title: "Document rollback and business continuity plans",
      description:
        "Ensure each migration wave has recovery procedures and communication plans for application owners.",
    },
    {
      priority: "low",
      title: "Upskill operations teams",
      description:
        "Train virtualization and platform teams on OpenShift Virtualization day-2 operations and MTV workflows.",
    },
  ],

  documentation: [
    {
      title: "RHV Product Lifecycle Policy",
      description:
        "Official lifecycle phases, dates, and support expectations for Red Hat Virtualization.",
      url: "https://access.redhat.com/placeholder/rhv-lifecycle-policy",
    },
    {
      title: "OpenShift Virtualization Documentation",
      description:
        "Architecture, installation, and operations guidance for the recommended destination platform.",
      url: "https://docs.openshift.com/placeholder/virtualization",
    },
    {
      title: "Migration Toolkit for Virtualization Guide",
      description:
        "How to install MTV, connect RHV providers, and migrate virtual machines.",
      url: "https://access.redhat.com/placeholder/mtv-migration-guide",
    },
    {
      title: "RHV to OpenShift Virtualization Migration Path",
      description:
        "Recommended migration patterns, prerequisites, and validation checklist.",
      url: "https://access.redhat.com/placeholder/rhv-to-osv-path",
    },
    {
      title: "Extended Life Support Terms",
      description:
        "Details on what remains supported during RHV Extended Life Phase.",
      url: "https://access.redhat.com/placeholder/rhv-extended-life-terms",
    },
  ],

  frequentlyAskedQuestions: [
    {
      question: "Is Red Hat Virtualization still supported?",
      answer:
        "RHV is in Extended Life Phase. Limited support continues for eligible Premium customers until June 30, 2026. After that date, RHV is End-of-Life and unsupported.",
    },
    {
      question: "What is the recommended migration destination?",
      answer:
        "Red Hat recommends migrating RHV workloads to OpenShift Virtualization using the Migration Toolkit for Virtualization (MTV).",
    },
    {
      question: "Can we continue running RHV after Extended Life ends?",
      answer:
        "Workloads may continue to run technically, but they will no longer receive Red Hat product support, security errata, or lifecycle commitments. This creates significant operational and compliance risk.",
    },
    {
      question: "Will Red Hat still ship RHV security fixes?",
      answer:
        "During Extended Life, security coverage is limited primarily to Critical and Important issues. Non-security fixes and new features are not part of the Extended Life model.",
    },
    {
      question: "How should we start if migration has not begun?",
      answer:
        "Begin with an estate inventory, confirm TAM engagement, stand up a pilot OpenShift Virtualization environment, and migrate a small set of low-risk VMs with MTV.",
    },
    {
      question: "What if budget constraints delay migration?",
      answer:
        "Document residual risk, keep Extended Life entitlements active, prioritize the highest-risk workloads first, and work with your account team on a phased plan that still targets completion before support ends.",
    },
  ],

  aiContextNotes: {
    primaryIntent:
      "Help customers understand RHV End-of-Life status, support boundaries, and practical migration steps toward OpenShift Virtualization.",
    tone: "Clear, factual, and consultative — suitable for enterprise customers and Red Hat account teams.",
    mustEmphasize: [
      "Extended Life ends on June 30, 2026",
      "OpenShift Virtualization is the recommended destination",
      "MTV is the supported migration tool",
      "Extended Life is limited support, not Full Support",
      "Customers should start migration planning immediately if not already underway",
    ],
    mustAvoid: [
      "Promising unsupported RHV feature work or indefinite support extensions",
      "Inventing official documentation URLs — use placeholders until confirmed",
      "Providing commands or procedures that imply live environment access",
      "Speaking as if AI integrations or backend systems are already connected",
    ],
    escalationGuidance:
      "For subscription, entitlement, or account-specific commitments, direct the user to their Technical Account Manager or Red Hat Support.",
    samplePrompts: [
      "What does RHV Extended Life include and exclude?",
      "How do we migrate RHV 4.4 SP1 to OpenShift Virtualization?",
      "What should we tell leadership about RHV EOL risk?",
      "What are the first three customer actions if migration has not started?",
    ],
  },
};

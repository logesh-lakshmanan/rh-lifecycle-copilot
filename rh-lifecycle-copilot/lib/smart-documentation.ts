import type { LifecycleIntent } from "@/assistant/types";
import type { ProductKnowledge } from "@/knowledge";
import type {
  DocumentationAudience,
  DocumentationCategory,
  DocumentationProjectPhase,
  SmartDocumentationCatalog,
  SmartDocumentationCategoryGroup,
  SmartDocumentationItem,
  SmartDocumentationProgress,
} from "@/types/smart-documentation";

interface DocSeed {
  id: string;
  title: string;
  description: string;
  url: string;
  category: DocumentationCategory;
  whyRecommended: string;
  audience: DocumentationAudience[];
  projectPhase: DocumentationProjectPhase;
  estimatedReadingMinutes: number;
  mustRead?: boolean;
  topicTags: string[];
  progressStatus?: SmartDocumentationItem["progressStatus"];
}

const CATEGORY_META: Record<
  DocumentationCategory,
  { label: string; description: string }
> = {
  lifecycle: {
    label: "Lifecycle",
    description: "Phases, dates, and end-of-support expectations",
  },
  migration: {
    label: "Migration",
    description: "Paths, tooling, and cutover guidance",
  },
  support: {
    label: "Support",
    description: "Entitlements, limitations, and escalation",
  },
  architecture: {
    label: "Architecture",
    description: "Target platform design and sizing",
  },
  best_practices: {
    label: "Best Practices",
    description: "Repeatable patterns for program execution",
  },
  troubleshooting: {
    label: "Troubleshooting",
    description: "Common failures and remediation steps",
  },
  videos: {
    label: "Videos",
    description: "Short enablement and walkthrough content",
  },
};

const INTENT_TOPIC_TAGS: Record<LifecycleIntent, string[]> = {
  support_eligibility: ["support", "entitlement", "extended life", "premium"],
  lifecycle_status: ["lifecycle", "eol", "timeline", "phase"],
  migration_guidance: ["migration", "mtv", "openshift", "pilot", "wave"],
  risks: ["risk", "security", "compliance", "continuity"],
  faq: ["faq", "support", "migration"],
  portfolio_recommendations: ["portfolio", "risk", "priority"],
  general: ["lifecycle", "migration", "support"],
};

/**
 * Supplemental mock catalog covering all assistant categories.
 * Knowledge-module docs are merged in and enriched below.
 */
const SUPPLEMENTAL_DOCS: DocSeed[] = [
  {
    id: "arch-ocp-virt-design",
    title: "OpenShift Virtualization Reference Architecture",
    description:
      "Design patterns for networking, storage, and cluster sizing when hosting migrated VMs.",
    url: "https://docs.openshift.com/placeholder/virt-reference-architecture",
    category: "architecture",
    whyRecommended:
      "Helps architects validate the destination platform before pilot waves begin.",
    audience: ["Architects", "Platform Engineers"],
    projectPhase: "Planning",
    estimatedReadingMinutes: 18,
    mustRead: true,
    topicTags: ["architecture", "openshift", "sizing", "migration"],
    progressStatus: "not_started",
  },
  {
    id: "bp-wave-planning",
    title: "Migration Wave Planning Best Practices",
    description:
      "How to sequence discovery, pilot, and production waves with clear exit criteria.",
    url: "https://access.redhat.com/placeholder/migration-wave-best-practices",
    category: "best_practices",
    whyRecommended:
      "Reduces program risk by aligning owners, windows, and rollback gates.",
    audience: ["TAMs", "Architects", "Platform Engineers"],
    projectPhase: "Execution",
    estimatedReadingMinutes: 12,
    topicTags: ["migration", "wave", "pilot", "best practices"],
    progressStatus: "not_started",
  },
  {
    id: "ts-mtv-common",
    title: "MTV Common Migration Failures",
    description:
      "Troubleshooting provider connectivity, warm migration stalls, and guest network issues.",
    url: "https://access.redhat.com/placeholder/mtv-troubleshooting",
    category: "troubleshooting",
    whyRecommended:
      "Shortens time-to-recover when pilot cutovers encounter MTV errors.",
    audience: ["Operators", "Platform Engineers"],
    projectPhase: "Pilot",
    estimatedReadingMinutes: 10,
    topicTags: ["troubleshooting", "mtv", "migration", "network"],
    progressStatus: "not_started",
  },
  {
    id: "vid-mtv-overview",
    title: "MTV Overview Video (12 min)",
    description:
      "Visual walkthrough of provider setup, plan creation, and first VM migration.",
    url: "https://www.youtube.com/placeholder/mtv-overview",
    category: "videos",
    whyRecommended:
      "Fast enablement for teams new to Migration Toolkit for Virtualization.",
    audience: ["Operators", "Platform Engineers", "TAMs"],
    projectPhase: "Discovery",
    estimatedReadingMinutes: 12,
    topicTags: ["video", "mtv", "migration", "enablement"],
    progressStatus: "in_progress",
  },
  {
    id: "vid-lifecycle-brief",
    title: "Lifecycle Risk Briefing for Leaders",
    description:
      "Executive-oriented overview of Extended Life pressure and migration urgency.",
    url: "https://www.youtube.com/placeholder/lifecycle-briefing",
    category: "videos",
    whyRecommended:
      "Useful when preparing leadership updates on EOL exposure and next actions.",
    audience: ["Executives", "TAMs"],
    projectPhase: "Discovery",
    estimatedReadingMinutes: 8,
    topicTags: ["lifecycle", "risk", "executive", "video"],
    progressStatus: "not_started",
  },
  {
    id: "bp-security-hardening",
    title: "Post-Migration Security Hardening Checklist",
    description:
      "Controls to validate after workloads land on OpenShift Virtualization.",
    url: "https://access.redhat.com/placeholder/post-migration-security",
    category: "best_practices",
    whyRecommended:
      "Closes security and compliance gaps once migrations leave Extended Life platforms.",
    audience: ["Security / Compliance", "Platform Engineers"],
    projectPhase: "Stabilization",
    estimatedReadingMinutes: 9,
    topicTags: ["security", "compliance", "best practices", "stabilization"],
    progressStatus: "not_started",
  },
];

const KNOWN_DOC_ENRICHMENT: Record<
  string,
  Omit<DocSeed, "id" | "title" | "description" | "url">
> = {
  "RHV Product Lifecycle Policy": {
    category: "lifecycle",
    whyRecommended:
      "Establishes official phase dates and expectations before planning conversations.",
    audience: ["Executives", "TAMs", "Architects"],
    projectPhase: "Discovery",
    estimatedReadingMinutes: 8,
    mustRead: true,
    topicTags: ["lifecycle", "eol", "policy", "phase"],
    progressStatus: "completed",
  },
  "OpenShift Virtualization Documentation": {
    category: "architecture",
    whyRecommended:
      "Defines the destination platform capabilities your migration target depends on.",
    audience: ["Architects", "Platform Engineers", "Operators"],
    projectPhase: "Planning",
    estimatedReadingMinutes: 20,
    mustRead: true,
    topicTags: ["openshift", "architecture", "virtualization"],
    progressStatus: "in_progress",
  },
  "Migration Toolkit for Virtualization Guide": {
    category: "migration",
    whyRecommended:
      "Operational guide for MTV installation, providers, and VM cutover workflows.",
    audience: ["Platform Engineers", "Operators"],
    projectPhase: "Pilot",
    estimatedReadingMinutes: 25,
    mustRead: true,
    topicTags: ["mtv", "migration", "pilot", "cutover"],
    progressStatus: "not_started",
  },
  "RHV to OpenShift Virtualization Migration Path": {
    category: "migration",
    whyRecommended:
      "Summarizes the recommended path, prerequisites, and validation checklist.",
    audience: ["TAMs", "Architects", "Executives"],
    projectPhase: "Planning",
    estimatedReadingMinutes: 14,
    mustRead: true,
    topicTags: ["migration", "path", "rhv", "openshift"],
    progressStatus: "not_started",
  },
  "Extended Life Support Terms": {
    category: "support",
    whyRecommended:
      "Clarifies what remains supported while Extended Life is still active.",
    audience: ["TAMs", "Security / Compliance", "Executives"],
    projectPhase: "Discovery",
    estimatedReadingMinutes: 7,
    mustRead: false,
    topicTags: ["support", "extended life", "entitlement"],
    progressStatus: "completed",
  },
};

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 56);
}

function defaultEnrichment(title: string): Omit<
  DocSeed,
  "id" | "title" | "description" | "url"
> {
  return {
    category: "best_practices",
    whyRecommended: `Recommended reference for ${title} during lifecycle planning.`,
    audience: ["Architects", "TAMs"],
    projectPhase: "Planning",
    estimatedReadingMinutes: 10,
    mustRead: false,
    topicTags: ["general", "documentation"],
    progressStatus: "not_started",
  };
}

function tokenize(value: string): string[] {
  return value
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length > 2);
}

function scoreRelevance(
  item: Pick<SmartDocumentationItem, "title" | "description" | "topicTags" | "category">,
  topic: string | null,
  intent: LifecycleIntent | null
): { score: number; reason: string } {
  if (!topic && !intent) {
    return {
      score: item.topicTags.includes("lifecycle") ? 55 : 40,
      reason: "Baseline relevance for the selected product context.",
    };
  }

  const topicTokens = tokenize(topic ?? "");
  const intentTags = intent ? INTENT_TOPIC_TAGS[intent] : [];
  const haystack = [
    item.title,
    item.description,
    item.category,
    ...item.topicTags,
  ]
    .join(" ")
    .toLowerCase();

  let score = 25;
  let matched = 0;

  for (const tag of [...item.topicTags, ...intentTags]) {
    if (haystack.includes(tag.toLowerCase()) || topicTokens.includes(tag)) {
      score += 12;
      matched += 1;
    }
  }

  for (const token of topicTokens) {
    if (haystack.includes(token)) {
      score += 6;
      matched += 1;
    }
  }

  score = Math.max(10, Math.min(98, score));

  return {
    score,
    reason:
      matched > 0
        ? `Aligned to the current ${intent ? intent.replaceAll("_", " ") : "conversation"} topic.`
        : "General product relevance; lower match to the active question.",
  };
}

function computeProgress(
  items: SmartDocumentationItem[]
): SmartDocumentationProgress {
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
}

function toItem(
  seed: DocSeed,
  topic: string | null,
  intent: LifecycleIntent | null
): SmartDocumentationItem {
  const relevance = scoreRelevance(seed, topic, intent);
  return {
    id: seed.id,
    title: seed.title,
    description: seed.description,
    url: seed.url,
    category: seed.category,
    whyRecommended: seed.whyRecommended,
    audience: seed.audience,
    projectPhase: seed.projectPhase,
    estimatedReadingMinutes: seed.estimatedReadingMinutes,
    mustRead: Boolean(seed.mustRead),
    topicTags: seed.topicTags,
    relevanceScore: relevance.score,
    relevanceReason: relevance.reason,
    progressStatus: seed.progressStatus ?? "not_started",
  };
}

export interface BuildSmartDocumentationOptions {
  productId: string;
  knowledge: ProductKnowledge;
  /** Latest user question or free-text topic from the assistant session. */
  activeTopic?: string | null;
  /** Optional grounded intent from the assistant orchestrator. */
  activeIntent?: LifecycleIntent | null;
}

/**
 * Builds a Smart Documentation catalog from ProductKnowledge + mock supplements.
 * Future: replace seed assembly with Red Hat documentation API responses.
 */
export function buildSmartDocumentationCatalog(
  options: BuildSmartDocumentationOptions
): SmartDocumentationCatalog {
  const {
    productId,
    knowledge,
    activeTopic = null,
    activeIntent = null,
  } = options;

  const fromKnowledge: DocSeed[] = knowledge.documentation.map((doc) => {
    const enrichment =
      KNOWN_DOC_ENRICHMENT[doc.title] ?? defaultEnrichment(doc.title);
    return {
      id: `${productId}-${slugify(doc.title)}`,
      title: doc.title,
      description: doc.description,
      url: doc.url,
      ...enrichment,
    };
  });

  const knownTitles = new Set(fromKnowledge.map((doc) => doc.title));
  const supplemental = SUPPLEMENTAL_DOCS.filter(
    (doc) => !knownTitles.has(doc.title)
  ).map((doc) => ({
    ...doc,
    id: `${productId}-${doc.id}`,
  }));

  const items = [...fromKnowledge, ...supplemental]
    .map((seed) => toItem(seed, activeTopic, activeIntent))
    .sort((a, b) => b.relevanceScore - a.relevanceScore);

  const categoryOrder = Object.keys(CATEGORY_META) as DocumentationCategory[];
  const categories: SmartDocumentationCategoryGroup[] = categoryOrder.map(
    (categoryId) => ({
      id: categoryId,
      label: CATEGORY_META[categoryId].label,
      description: CATEGORY_META[categoryId].description,
      items: items
        .filter((item) => item.category === categoryId)
        .sort((a, b) => {
          if (a.mustRead !== b.mustRead) return a.mustRead ? -1 : 1;
          return b.relevanceScore - a.relevanceScore;
        }),
    })
  );

  const mustRead = items.filter((item) => item.mustRead);
  const relatedResources = items.slice(0, 4);

  return {
    productId,
    productName: knowledge.productOverview.name,
    activeTopic,
    categories,
    mustRead,
    relatedResources,
    progress: computeProgress(items),
    source: "mock",
  };
}

export function cycleDocumentationProgress(
  status: SmartDocumentationItem["progressStatus"]
): SmartDocumentationItem["progressStatus"] {
  const order: SmartDocumentationItem["progressStatus"][] = [
    "not_started",
    "in_progress",
    "completed",
  ];
  const index = order.indexOf(status);
  return order[(index + 1) % order.length];
}

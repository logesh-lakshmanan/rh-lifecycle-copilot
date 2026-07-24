import type {
  ChatMessage,
  KpiMetric,
  LifecycleProduct,
  ReportSummary,
} from "@/types";

export const kpiMetrics: KpiMetric[] = [
  {
    id: "products",
    label: "Products Tracked",
    value: "48",
    change: "+6 this quarter",
    trend: "up",
    description: "Active Red Hat products in your portfolio",
  },
  {
    id: "eol",
    label: "Upcoming EOL",
    value: "12",
    change: "Within 12 months",
    trend: "neutral",
    description: "Products reaching end of support soon",
  },
  {
    id: "risks",
    label: "Critical Risks",
    value: "5",
    change: "-2 vs last month",
    trend: "down",
    description: "High-impact lifecycle exposures",
  },
  {
    id: "ai",
    label: "AI Recommendations",
    value: "18",
    change: "3 new today",
    trend: "up",
    description: "Suggested migration and mitigation actions",
  },
];

export const lifecycleProducts: LifecycleProduct[] = [
  {
    id: "1",
    product: "Red Hat Virtualization",
    version: "4.4 SP1",
    phase: "Extended Life",
    supportEnds: "2026-06-30",
    risk: "Critical",
    category: "Virtualization",
    recommendedAction: "Migrate to OpenShift Virtualization",
  },
  {
    id: "2",
    product: "Red Hat Enterprise Linux",
    version: "7.9",
    phase: "Extended Life",
    supportEnds: "2026-06-30",
    risk: "High",
    category: "Operating System",
    recommendedAction: "Upgrade to RHEL 9",
  },
  {
    id: "3",
    product: "Red Hat OpenShift Container Platform",
    version: "4.12",
    phase: "Maintenance Support",
    supportEnds: "2025-01-17",
    risk: "High",
    category: "Container Platform",
    recommendedAction: "Upgrade to OCP 4.16+",
  },
  {
    id: "4",
    product: "Red Hat Ansible Automation Platform",
    version: "2.3",
    phase: "Maintenance Support",
    supportEnds: "2025-11-30",
    risk: "Medium",
    category: "Automation",
    recommendedAction: "Plan upgrade to AAP 2.5",
  },
  {
    id: "5",
    product: "Red Hat JBoss EAP",
    version: "7.4",
    phase: "Full Support",
    supportEnds: "2029-06-30",
    risk: "Low",
    category: "Middleware",
    recommendedAction: "Continue monitoring",
  },
  {
    id: "6",
    product: "Red Hat Satellite",
    version: "6.13",
    phase: "Maintenance Support",
    supportEnds: "2025-12-15",
    risk: "Medium",
    category: "Infrastructure",
    recommendedAction: "Upgrade to Satellite 6.15",
  },
  {
    id: "7",
    product: "Red Hat OpenShift Data Foundation",
    version: "4.12",
    phase: "Maintenance Support",
    supportEnds: "2025-01-17",
    risk: "High",
    category: "Storage",
    recommendedAction: "Align with OCP cluster upgrade",
  },
  {
    id: "8",
    product: "Red Hat Enterprise Linux",
    version: "8.10",
    phase: "Full Support",
    supportEnds: "2029-05-31",
    risk: "Low",
    category: "Operating System",
    recommendedAction: "Maintain current posture",
  },
  {
    id: "9",
    product: "Red Hat OpenStack Platform",
    version: "16.2",
    phase: "Extended Life",
    supportEnds: "2024-12-31",
    risk: "Critical",
    category: "Cloud Infrastructure",
    recommendedAction: "Migrate workloads to OpenShift",
  },
  {
    id: "10",
    product: "Red Hat 3scale API Management",
    version: "2.13",
    phase: "Maintenance Support",
    supportEnds: "2025-06-30",
    risk: "Medium",
    category: "API Management",
    recommendedAction: "Evaluate 3scale 2.14 upgrade path",
  },
  {
    id: "11",
    product: "Red Hat Fuse",
    version: "7.11",
    phase: "End of Life",
    supportEnds: "2024-06-30",
    risk: "Critical",
    category: "Integration",
    recommendedAction: "Migrate to Camel / OpenShift",
  },
  {
    id: "12",
    product: "Red Hat OpenShift Container Platform",
    version: "4.16",
    phase: "Full Support",
    supportEnds: "2026-06-27",
    risk: "Low",
    category: "Container Platform",
    recommendedAction: "Continue monitoring",
  },
];

export const sampleChatMessages: ChatMessage[] = [
  {
    id: "m1",
    role: "assistant",
    content:
      "Hello! I'm the Lifecycle Copilot. I can help you understand product support timelines, migration options, and risk exposure. What would you like to explore?",
    timestamp: "10:00 AM",
  },
  {
    id: "m2",
    role: "user",
    content: "What should we do about RHV 4.4 SP1?",
    timestamp: "10:01 AM",
  },
  {
    id: "m3",
    role: "assistant",
    content:
      "RHV 4.4 SP1 is in Extended Life Phase with support ending June 30, 2026. Recommended path: migrate workloads to OpenShift Virtualization using the Migration Toolkit for Virtualization (MTV). Start with a discovery workshop, then pilot 5–10 low-risk VMs before a full rollout.",
    timestamp: "10:01 AM",
  },
];

export const chatSuggestions = [
  "Show products reaching EOL in the next 6 months",
  "Compare RHEL 7 vs RHEL 9 upgrade effort",
  "What are the risks of staying on RHV Extended Life?",
  "Summarize critical lifecycle risks for leadership",
];

export const reportSummaries: ReportSummary[] = [
  {
    id: "r1",
    title: "Portfolio coverage",
    value: "94%",
    description: "Products with complete lifecycle metadata",
  },
  {
    id: "r2",
    title: "Avg. days to EOL",
    value: "218",
    description: "Across products in Extended Life",
  },
  {
    id: "r3",
    title: "Migrations planned",
    value: "9",
    description: "Active migration initiatives this FY",
  },
  {
    id: "r4",
    title: "Risk reduction",
    value: "27%",
    description: "Critical risks closed vs prior quarter",
  },
];

export const phaseDistribution = [
  { name: "Full Support", value: 18 },
  { name: "Maintenance", value: 14 },
  { name: "Extended Life", value: 11 },
  { name: "End of Life", value: 5 },
];

export const monthlyRiskTrend = [
  { month: "Jan", critical: 8, high: 12, medium: 15 },
  { month: "Feb", critical: 7, high: 11, medium: 16 },
  { month: "Mar", critical: 7, high: 10, medium: 14 },
  { month: "Apr", critical: 6, high: 12, medium: 13 },
  { month: "May", critical: 5, high: 11, medium: 14 },
  { month: "Jun", critical: 5, high: 9, medium: 12 },
];

export const categoryBreakdown = [
  { category: "OS", count: 12 },
  { category: "Platform", count: 10 },
  { category: "Middleware", count: 8 },
  { category: "Virtualization", count: 7 },
  { category: "Automation", count: 6 },
  { category: "Storage", count: 5 },
];

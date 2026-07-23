export type LifecyclePhaseStatus = "completed" | "current" | "upcoming";
export type SupportServiceStatus = "supported" | "limited" | "unsupported";
export type ActionPriority = "high" | "medium" | "low";
export type MigrationStatus =
  | "not_started"
  | "in_progress"
  | "completed"
  | "declined";

export interface SupportService {
  name: string;
  status: SupportServiceStatus;
  description: string;
}

export interface NextAction {
  id: string;
  title: string;
  description: string;
  priority: ActionPriority;
  completed?: boolean;
}

export interface TeamMember {
  name: string;
  role: string;
  email: string;
  initials: string;
  primary?: boolean;
}

export interface LifecycleMilestone {
  date: string;
  label: string;
  description: string;
  status: LifecyclePhaseStatus;
}

export interface Customer {
  id: string;
  name: string;
  industry: string;
  product: {
    name: string;
    version: string;
    lifecyclePhase: string;
    subscription: string;
    customerSince: number;
    supportEndDate: string;
    extendedLifeEndDate: string;
  };
  infrastructure: {
    clusters: number;
    hypervisors: number;
    virtualMachines: number;
    regions: string[];
  };
  migration: {
    status: MigrationStatus;
    progress: number;
    recommendedPlatform?: string;
    migrationTool?: string;
    declined?: boolean;
    declineReason?: string;
    surveyCompleted?: boolean;
  };
  support: {
    services: SupportService[];
  };
  nextActions: NextAction[];
  team: TeamMember[];
  lifecycleTimeline: LifecycleMilestone[];
}

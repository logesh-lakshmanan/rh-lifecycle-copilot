import {
  Bot,
  BriefcaseBusiness,
  FileBarChart,
  LayoutDashboard,
  Map,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
}

export const mainNavItems: NavItem[] = [
  { title: "Dashboard", href: "/", icon: LayoutDashboard },
  { title: "Lifecycle Explorer", href: "/lifecycle-explorer", icon: Map },
  {
    title: "Portfolio Assessment",
    href: "/portfolio-assessment",
    icon: BriefcaseBusiness,
  },
  { title: "AI Assistant", href: "/ai-assistant", icon: Bot },
  { title: "Reports", href: "/reports", icon: FileBarChart },
  { title: "Settings", href: "/settings", icon: Settings },
];

export const siteConfig = {
  name: "Red Hat Lifecycle Copilot",
  shortName: "Lifecycle Copilot",
  description:
    "Track product lifecycles, manage EOL risk, and plan migrations.",
} as const;

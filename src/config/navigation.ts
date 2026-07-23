import {
  BookOpen,
  Bot,
  LayoutDashboard,
  Map,
  MessageSquare,
  Users,
} from "lucide-react";

import type { NavItem } from "@/types/navigation";

export const mainNavItems: NavItem[] = [
  {
    title: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
    description: "Overview of your product lifecycle status",
  },
  {
    title: "Journey",
    href: "/journey",
    icon: Map,
    description: "Step-by-step migration and upgrade path",
  },
  {
    title: "AI Assistant",
    href: "/ai-assistant",
    icon: Bot,
    description: "Get guided help for your EOL transition",
  },
  {
    title: "Documentation",
    href: "/documentation",
    icon: BookOpen,
    description: "Technical docs, guides, and references",
  },
  {
    title: "Contacts",
    href: "/contacts",
    icon: Users,
    description: "Your Red Hat support and account team",
  },
  {
    title: "Feedback",
    href: "/feedback",
    icon: MessageSquare,
    description: "Share your experience and suggestions",
  },
];

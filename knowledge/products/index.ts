import { openshiftKnowledge } from "@/knowledge/products/openshift";
import { rhelKnowledge } from "@/knowledge/products/rhel";
import { rhvKnowledge } from "@/knowledge/products/rhv";
import { satelliteKnowledge } from "@/knowledge/products/satellite";
import type { ProductKnowledge } from "@/knowledge/types/product-knowledge";

export type ProductModuleStatus = "complete" | "placeholder";

/**
 * Product knowledge module entry.
 * Add a new Red Hat product by creating knowledge/products/<id>.ts and
 * registering it here — no Decision Engine or UI business logic changes required.
 */
export interface ProductKnowledgeModule {
  id: string;
  label: string;
  description: string;
  status: ProductModuleStatus;
  knowledge: ProductKnowledge;
}

export const productModules: ProductKnowledgeModule[] = [
  {
    id: "rhv",
    label: "Red Hat Virtualization (RHV)",
    description: "Fully implemented End-of-Life reference product",
    status: "complete",
    knowledge: rhvKnowledge,
  },
  {
    id: "rhel",
    label: "Red Hat Enterprise Linux (RHEL)",
    description: "Placeholder knowledge module — expand editorial content later",
    status: "placeholder",
    knowledge: rhelKnowledge,
  },
  {
    id: "openshift",
    label: "Red Hat OpenShift",
    description: "Placeholder knowledge module — expand editorial content later",
    status: "placeholder",
    knowledge: openshiftKnowledge,
  },
  {
    id: "satellite",
    label: "Red Hat Satellite",
    description: "Placeholder knowledge module — expand editorial content later",
    status: "placeholder",
    knowledge: satelliteKnowledge,
  },
];

export const productModuleRegistry: Record<string, ProductKnowledgeModule> =
  Object.fromEntries(productModules.map((module) => [module.id, module]));

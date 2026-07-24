export interface ProductOption {
  id: string;
  label: string;
  description: string;
}

/**
 * Products available in the Lifecycle Copilot selector.
 * Add entries here as new knowledge modules are introduced.
 */
export const availableProducts: ProductOption[] = [
  {
    id: "rhv",
    label: "Red Hat Virtualization (RHV)",
    description: "End-of-Life guidance and migration path",
  },
];

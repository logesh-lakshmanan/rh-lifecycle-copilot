import { rhvKnowledge, type RhvKnowledge } from "@/knowledge/products/rhv";

/**
 * Resolve product knowledge by product ID.
 * Currently supports RHV only; returns null for unknown products.
 */
export function getProductKnowledge(
  productId: string
): RhvKnowledge | null {
  switch (productId) {
    case "rhv":
      return rhvKnowledge;
    default:
      return null;
  }
}

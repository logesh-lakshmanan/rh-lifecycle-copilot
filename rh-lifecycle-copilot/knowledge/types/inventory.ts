/**
 * Reusable customer inventory model for multi-product portfolio analysis.
 * Designed so CSV/upload adapters can map into this shape without changing
 * Decision Engine or portfolio assessment logic.
 */

export type InventoryProductId = "rhv" | "rhel" | "openshift" | "satellite";

export type InventoryEnvironment =
  | "production"
  | "staging"
  | "development"
  | "dr"
  | "unknown";

export interface InventoryItem {
  id: string;
  productId: InventoryProductId;
  productName: string;
  version: string;
  environment: InventoryEnvironment;
  quantity: number;
  quantityUnit: "hosts" | "clusters" | "vms" | "subscriptions" | "instances";
  owner?: string;
  region?: string;
  notes?: string;
}

export interface CustomerInventory {
  id: string;
  customerName: string;
  source: "mock" | "csv" | "api";
  importedAt: string;
  items: InventoryItem[];
}

export interface InventoryCsvRow {
  product_id: string;
  product_name: string;
  version: string;
  environment: string;
  quantity: string | number;
  quantity_unit: string;
  owner?: string;
  region?: string;
  notes?: string;
}

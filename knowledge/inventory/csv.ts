import type {
  CustomerInventory,
  InventoryCsvRow,
  InventoryEnvironment,
  InventoryItem,
  InventoryProductId,
} from "@/knowledge/types/inventory";

const PRODUCT_IDS: InventoryProductId[] = [
  "rhv",
  "rhel",
  "openshift",
  "satellite",
];

function isProductId(value: string): value is InventoryProductId {
  return PRODUCT_IDS.includes(value as InventoryProductId);
}

function normalizeEnvironment(value: string): InventoryEnvironment {
  const normalized = value.trim().toLowerCase();
  if (
    normalized === "production" ||
    normalized === "staging" ||
    normalized === "development" ||
    normalized === "dr"
  ) {
    return normalized;
  }
  return "unknown";
}

function normalizeQuantityUnit(
  value: string
): InventoryItem["quantityUnit"] {
  const normalized = value.trim().toLowerCase();
  if (
    normalized === "hosts" ||
    normalized === "clusters" ||
    normalized === "vms" ||
    normalized === "subscriptions" ||
    normalized === "instances"
  ) {
    return normalized;
  }
  return "instances";
}

/**
 * Convert normalized CSV rows into the reusable inventory model.
 * Upload UI can parse files into InventoryCsvRow[] and call this.
 */
export function mapCsvRowsToInventory(
  rows: InventoryCsvRow[],
  options?: {
    customerName?: string;
    inventoryId?: string;
  }
): CustomerInventory {
  const items: InventoryItem[] = [];

  rows.forEach((row, index) => {
    const productId = row.product_id.trim().toLowerCase();
    if (!isProductId(productId)) {
      return;
    }

    items.push({
      id: `csv-${index + 1}`,
      productId,
      productName: row.product_name.trim() || productId.toUpperCase(),
      version: String(row.version).trim(),
      environment: normalizeEnvironment(row.environment),
      quantity: Number(row.quantity) || 0,
      quantityUnit: normalizeQuantityUnit(String(row.quantity_unit)),
      ...(row.owner?.trim() ? { owner: row.owner.trim() } : {}),
      ...(row.region?.trim() ? { region: row.region.trim() } : {}),
      ...(row.notes?.trim() ? { notes: row.notes.trim() } : {}),
    });
  });

  return {
    id: options?.inventoryId ?? `inv-csv-${Date.now()}`,
    customerName: options?.customerName ?? "Imported portfolio",
    source: "csv",
    importedAt: new Date().toISOString(),
    items,
  };
}

/**
 * Placeholder CSV parser for a future upload implementation.
 * Accepts raw CSV text with a header row matching InventoryCsvRow keys.
 */
export function parseInventoryCsv(csvText: string): InventoryCsvRow[] {
  const lines = csvText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    return [];
  }

  const headers = lines[0].split(",").map((header) => header.trim());
  return lines.slice(1).map((line) => {
    const values = line.split(",").map((value) => value.trim());
    const row: Record<string, string> = {};
    headers.forEach((header, index) => {
      row[header] = values[index] ?? "";
    });
    return row as unknown as InventoryCsvRow;
  });
}
